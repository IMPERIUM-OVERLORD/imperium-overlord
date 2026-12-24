"""Aba Search (23/12/2026). search.py → PNCP simulado (rápido, sempre igual); search.py vivo → PNCP de verdade.
Servidor em 127.0.0.1:8091 (ou IMP_BASE). Esperado: RESULTADO n/n OK."""
import datetime, json, os, re, sys, urllib.parse
from pathlib import Path
from playwright.sync_api import sync_playwright
B = os.environ.get('IMP_BASE', 'http://127.0.0.1:8091/'); VIVO = 'vivo' in sys.argv
CH = str(Path.home() / '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome'); OUT = Path(__file__).parent / 'prints'
dia = lambda n: (datetime.date.today() + datetime.timedelta(n)).isoformat()
res, erros = [], []
def ok(nome, c, info=''): res.append(bool(c)); print('OK   ' if c else 'FALHA', nome, '' if c and not VIVO else f' [{info}]')
def ed(seq, desc, dias=12, valor=100000, uf='PA', **k):
    return {'orgao_cnpj': '11111111000111', 'ano': '2026', 'numero_sequencial': str(seq), 'orgao_nome': f'MUNICIPIO {seq}', 'municipio_nome': 'Belém', 'uf': uf, 'description': desc, 'title': f'Edital nº {seq}/2026',
            'modalidade_licitacao_nome': 'Pregão - Eletrônico', 'srp': True, 'valor_total_estimado': valor, 'data_fim_vigencia': dia(dias) + 'T09:00', 'situacao_id': '1', 'cancelado': False, **k}
BASE = {'mochila': [ed(1, '[LICITANET] - Aquisição de mochilas escolares'), ed(2, 'Aquisição de EPIs e materiais diversos', valor=0, indicador_orcamento_sigiloso=True), ed(3, 'Mochilas suspensas', situacao_id='4'), ed(4, 'Mochilas para 2028', dias=400), ed(5, 'Mochila encerrada', dias=-1)],
        '"kit escolar"': [ed(1, 'Aquisição de mochilas escolares')], 'kit escolar': [ed(6, 'Kits escolares para a rede', valor=5000000), ed(7, 'Transporte escolar')]}
modo = {'busca': 200, 'urls': []}
def rota(r):
    u = r.request.url; modo['urls'].append(u); q = urllib.parse.parse_qs(urllib.parse.urlparse(u).query)
    J = lambda o, s=200: r.fulfill(status=s, content_type='application/json', headers={'access-control-allow-origin': '*'}, body=json.dumps(o))
    if '/api/search/' in u:
        if modo['busca'] != 200: return J({}, modo['busca'])
        it = BASE.get((q.get('q') or [''])[0], []); return J({'items': it, 'total': 1282 if (q.get('q') or [''])[0] == 'mochila' else len(it)})
    if '/api/consulta/' in u:
        p = int(q['pagina'][0])
        if p > 3: return J({}, 429)
        return J({'totalPaginas': 9, 'data': [{'orgaoEntidade': {'cnpj': '22222222000122', 'razaoSocial': 'ORGAO', 'esferaId': 'M'}, 'unidadeOrgao': {'ufSigla': 'PA', 'municipioNome': 'Belém'}, 'anoCompra': 2026, 'sequencialCompra': p, 'objetoCompra': 'Mochilas' if p < 3 else 'Licitação de obra', 'situacaoCompraId': 1, 'dataEncerramentoProposta': dia(9) + 'T10:00:00', 'valorTotalEstimado': 5}]})
    if u.split('?')[0].endswith('/itens'): return J([{'numeroItem': 1, 'descricao': 'Capacete', 'quantidade': 2, 'unidadeMedida': 'UN', 'valorUnitarioEstimado': 10, 'valorTotal': 20, 'tipoBeneficio': 5}, {'numeroItem': 2, 'descricao': 'Mochila <b>escolar</b>', 'quantidade': 500, 'unidadeMedida': 'UN', 'valorUnitarioEstimado': 50, 'valorTotal': 25000, 'tipoBeneficio': 1}])
    if u.endswith('/arquivos'): return J([{'titulo': 'edital.zip', 'tipoDocumentoId': 2, 'tipoDocumentoNome': 'Edital', 'url': 'https://www.pncp.gov.br/pncp-api/v1/x/1', 'statusAtivo': True}])
    if '/pncp-api/' in u: return r.fulfill(status=200, headers={'access-control-allow-origin': '*'}, body=modo.get('pdf') or b'PK\x03\x04zip')
    return J({}, 404)
estado = lambda pg: pg.evaluate("JSON.parse(localStorage.getItem('imperium.v2.state'))")
def espera(f): f.locator('#sr-ir:not([disabled])').wait_for(timeout=45000)

with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=CH, args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    ctx = nav.new_context(viewport={'width': 1440, 'height': 900}); ctx.set_default_timeout(15000)
    if not VIVO: ctx.route('https://www.pncp.gov.br/**', rota)
    pg = ctx.new_page(); pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(B + 'index.html#search', wait_until='domcontentloaded'); f = pg.frame_locator('#aba-search iframe'); f.locator('#f-search').wait_for()
    st = lambda: f.locator('#sr-status').inner_text(); linhas = lambda: f.locator('.srch-tab > tbody > tr:not(.sr-det)').count()
    if VIVO:
        ok('Abre vazia, sem exemplo falso', linhas() == 0, st())
        for q, uf in (('mochila', ''), ('uniforme, kit escolar', 'AC|AM|AP|PA|RO|RR|TO')):
            f.locator('[name=q]').fill(q); f.locator('[name=uf]').select_option(uf); f.locator('#sr-ir').click(); espera(f)
            ok(f'Vivo: "{q}" traz editais', linhas() > 0, f'{linhas()} na tela · {st()}')
        ok('Vivo: filtro do estado respeitado', all(re.search(r'/ (AC|AM|AP|PA|RO|RR|TO)$', x) for x in f.locator('.srch-tab > tbody > tr > td:first-child > span.mini').all_inner_texts()))
        f.locator('[data-ver]').first.click(); f.locator('.sr-arqs').wait_for(); ok('Vivo: itens e arquivos abrem', f.locator('.sr-det table tbody tr').count() > 0, f.locator('.sr-arqs').inner_text()[:160].replace('\n', ' '))
        pg.screenshot(path=str(OUT / 'search-vivo.png'))
        f.locator('.sr-arqs [data-ler]').first.click(); e = pg.frame_locator('#aba-edital iframe'); e.locator('#status').wait_for()
        try: pg.wait_for_function("(JSON.parse(localStorage.getItem('imperium.v2.state')).editais||[]).some(e=>e.pncpId)", timeout=40000)
        except Exception: pass
        n = [x for x in estado(pg)['editais'] if x.get('pncpId')]
        ok('Vivo: PDF do PNCP lido no Inserir Edital', n and n[0].get('importado'), f"{n[0]['numero']} · {n[0]['orgao'][:40]} · {len(n[0]['itens'])} itens" if n else e.locator('#status').inner_text())
        ok('Vivo: órgão veio preenchido', n and 'preencher' not in n[0]['orgao'], str(n and n[0].get('avisos')))
        pg.wait_for_timeout(2500); pg.screenshot(path=str(OUT / 'search-vivo-edital.png'))
    else:
        f.locator('[data-s="mochila"]').click(); f.locator('[data-s="kit escolar"]').click()
        ok('Ramos somam no campo', f.locator('[name=q]').input_value() == 'mochila, kit escolar'); f.locator('#sr-ir').click(); espera(f)
        t = f.locator('#sr-lista').inner_text()
        ok('Junta as palavras sem repetir edital', linhas() == 3, linhas()); ok('Fora: suspenso, encerrado, fora do prazo e palavra que não casa', not re.search('suspensas|encerrada|2028|Transporte', t))
        ok('Plural casa e marca "nos itens" quando não está no objeto', 'Kits escolares' in t and 'mochila · nos itens' in t); ok('Sem valor não vira R$ 0,00', 'sigiloso' in t and 'R$ 0,00' not in t.replace('\xa0', ' '))
        ok('Avisa quando há mais do que leu', '1.283' in st() and '2 fora' in st() and '1 com prazo depois' in st(), st())
        ok('Busca digitada não some depois', f.locator('[name=q]').input_value() == 'mochila, kit escolar')
        f.locator('#sr-ordem').select_option('valor'); ok('Ordena por valor', 'MUNICIPIO 6' in f.locator('.srch-tab tbody tr').first.inner_text())
        f.locator('[data-ver="11111111000111-2026-2"]').click(); f.locator('.sr-arqs').wait_for(); d = f.locator('.sr-det')
        ok('Itens: o que casa vem primeiro, com benefício ME/EPP', 'Mochila <b>escolar</b>' in d.locator('table tbody tr').first.inner_text() and 'Só ME/EPP' in d.inner_text())
        f.locator('[data-enviar="11111111000111-2026-2"]').click(); pg.wait_for_timeout(200); e0 = estado(pg)['editais'][0]
        ok('+ Editais leva para a Triagem sem marcar nada como conferido', e0['pncpId'].endswith('-2') and e0['fase'] == 'triagem' and all(c['st'] == 'at' for c in e0['checklist']) and f.locator('[data-enviar="11111111000111-2026-2"]').is_disabled())
        f.locator('[data-ler]').click(); e = pg.frame_locator('#aba-edital iframe'); e.locator('#status', has_text='compactado').wait_for(); ok('ZIP no lugar do PDF: explica e dá o link', e.locator('#status a').count() == 1)
        # PDF de verdade, com 1 item de R$ 5.000 × cadastro do PNCP com 2 itens e R$ 100.000: tem de acusar
        g = nav.new_page(); g.set_content('<h3>PREGÃO ELETRÔNICO Nº 012/2026</h3><p>PROCESSO ADMINISTRATIVO Nº 33/2026</p><p>OBJETO: Aquisição de mochilas escolares para a rede municipal.</p><table border=1><tr><th>ITEM</th><th>DESCRIÇÃO</th><th>UNID</th><th>QTD</th><th>VALOR UNIT</th><th>VALOR TOTAL</th></tr><tr><td>1</td><td>Mochila escolar em poliéster</td><td>UN</td><td>100</td><td>R$ 50,00</td><td>R$ 5.000,00</td></tr></table>' + '<p>Condições gerais da contratação conforme a Lei nº 14.133/2021.</p>' * 8)
        modo['pdf'] = g.pdf(); g.close()
        pg.click('nav.abas button[data-aba="search"]'); f.locator('[data-ver="11111111000111-2026-1"]').click(); f.locator('.sr-det [data-ler]').click()
        pg.wait_for_function("JSON.parse(localStorage.getItem('imperium.v2.state')).editais.some(e=>e.importado&&e.pncpId)", timeout=40000)
        x = next(e for e in estado(pg)['editais'] if e.get('importado') and e.get('pncpId')); av = ' '.join(x['avisos'])
        ok('PDF × PNCP: acusa itens (e valor, se lido) que não batem', 'Itens não batem' in av, x['avisos']); ok('Órgão e data vêm do PNCP quando o PDF não traz', x['orgao'] == 'MUNICIPIO 1' and x['abertura'] == dia(12), (x['orgao'], x['abertura']))
        modo['aviso'] = (len(x['itens']), x['avisos'])
        pg.reload(wait_until='domcontentloaded'); pg.click('nav.abas button[data-aba="search"]'); f.locator('.srch-tab').first.wait_for(); ok('Última busca continua lá ao reabrir', linhas() == 3)
        modo['busca'] = 503; f.locator('[name=q]').fill('mochila'); f.locator('#sr-ir').click(); espera(f)
        ok('Busca rápida fora: usa a API oficial e avisa que é parcial', linhas() == 2 and '3 de 9 páginas' in st(), st())
        ctx.route('https://www.pncp.gov.br/**', lambda r: r.abort()); f.locator('#sr-ir').click(); espera(f); ok('PNCP fora do ar: avisa e mantém a lista', 'não respondeu' in st() and linhas() == 2, st())
        ok('Só usa www.pncp.gov.br', all(u.startswith('https://www.pncp.gov.br/') for u in modo['urls']))
    ok('Zero erro de página', not erros, erros[:3]); nav.close()
if modo.get('aviso'): print('avisos do PDF simulado:', modo['aviso'])
print(f'\nRESULTADO: {sum(res)}/{len(res)} OK'); sys.exit(0 if all(res) else 1)
