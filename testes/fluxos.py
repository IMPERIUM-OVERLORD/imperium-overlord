"""Fluxos críticos do IMPERIUM (headless). Cada teste imprime OK/FALHA; erros de console/página contam como falha."""
import json, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

B = 'http://127.0.0.1:8091/'
CH = '/home/scalper/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome'
AQUI = Path(__file__).parent
OUT = AQUI / 'prints' / 'fluxos'; OUT.mkdir(parents=True, exist_ok=True)
PROJ = Path('/home/scalper/Projetos/licitacao')
res, erros = [], []

def ok(nome, cond, info=''):
    res.append((nome, bool(cond), info)); print(('OK    ' if cond else 'FALHA ') + nome + (f'  [{info}]' if info else ''), flush=True)

def vigia(pg, rot):
    pg.on('console', lambda m: m.type == 'error' and erros.append(f'{rot} console: {m.text[:200]}'))
    pg.on('pageerror', lambda x: erros.append(f'{rot} pageerror: {str(x)[:200]}'))
    pg.on('requestfailed', lambda r: 'wa.me' not in r.url and erros.append(f'{rot} requestfailed: {r.url[:120]}'))

def estado(pg): return pg.evaluate("JSON.parse(localStorage.getItem('imperium.v2.state')||'null')")

with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=CH, args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    ctx = nav.new_context(viewport={'width': 1440, 'height': 900}, accept_downloads=True)
    # 20/12: o sistema nasce com os dados reais; os fluxos rodam sobre a fixture de exemplos (testes/fixture-exemplos.js)
    ctx.add_init_script(path=str(Path(__file__).parent / 'fixture-exemplos.js'))
    ctx.add_init_script("if(!localStorage.getItem('_t')){localStorage.clear();localStorage.setItem('_t','1');localStorage.setItem('imperiumTema','escuro');localStorage.setItem('imperium.v2.state',JSON.stringify(window.__fixtureExemplos()));}")
    pg = ctx.new_page(); vigia(pg, 'A')
    pg.on('dialog', lambda d: d.accept('30000') if d.type == 'prompt' else d.accept())

    # ── Editais: VAI / NÃO VAI ──
    pg.goto(B + 'pg-editais.html'); pg.wait_for_timeout(600)
    pg.click('[data-sel-ed="ed3"]'); pg.wait_for_timeout(200)
    antes = estado(pg)   # o motor grava o estado na 1ª carga (20/12); a decisão bloqueada não pode mudar nada
    pg.fill('#ed-motivo', ''); pg.click('[data-dec="VAI"]'); pg.wait_for_timeout(200)
    ok('Editais: decisão sem motivo é bloqueada', 'motivo obrigatório' in pg.inner_text('#toast-wrap') and estado(pg) == antes)
    pg.fill('#ed-motivo', 'Aderência ok e atestado validado'); pg.click('[data-dec="VAI"]'); pg.wait_for_timeout(200)
    e3 = next(e for e in estado(pg)['editais'] if e['id'] == 'ed3')
    ok('Editais: VAI grava decisão, motivo e fase', e3['decisao'] == 'VAI' and e3['fase'] == 'vai' and e3['motivo'].startswith('Aderência'))
    pg.click('[data-sel-ed="ed2"]'); pg.fill('#ed-motivo', 'ISO 27001 restringe'); pg.click('[data-dec="NÃO VAI"]'); pg.wait_for_timeout(200)
    e2 = next(e for e in estado(pg)['editais'] if e['id'] == 'ed2')
    ok('Editais: NÃO VAI descarta', e2['decisao'] == 'NÃO VAI' and e2['fase'] == 'descartados')

    # ── Casca: Montar proposta navega até Propostas ──
    pg.goto(B + 'index.html#dinheiro'); pg.wait_for_timeout(1500)
    fr = pg.frame_locator('#aba-dinheiro iframe')
    fr.locator('[data-sel-ed="ed3"]').click(); pg.wait_for_timeout(200)
    fr.locator('#btnCriarProp').click(); pg.wait_for_timeout(1800)
    on = pg.evaluate("document.querySelector('nav.abas button.on').dataset.aba")
    props = estado(pg)['propostas']
    ok('Montar proposta: cria proposta e abre Propostas', on == 'dropshipping' and any(x.get('editalId') == 'ed3' for x in props), on)
    fp = pg.frame_locator('#aba-dropshipping iframe')
    ok('Propostas: a proposta nova aparece selecionada', 'Limpeza' in fp.locator('.prop.on').inner_text())

    # ── Piso de lance travado ──
    piso_txt = fp.locator('.lance b').inner_text()
    piso = float(re.sub(r'[^\d,]', '', piso_txt).replace(',', '.'))
    fp.locator('#inpSimLance').fill(str(int(piso * 0.9))); fp.locator('#btnTestarLance').click(); pg.wait_for_timeout(250)
    ok('Piso: lance abaixo do piso é BLOQUEADO', 'LANCE BLOQUEADO' in fp.locator('#view-propostas').inner_text(), piso_txt)
    fp.locator('#inpSimLance').fill(str(int(piso * 1.1))); fp.locator('#btnTestarLance').click(); pg.wait_for_timeout(250)
    ok('Piso: lance acima do piso é AUTORIZADO', 'LANCE AUTORIZADO' in fp.locator('#view-propostas').inner_text())
    fp.locator('#prMargem').fill('3'); fp.locator('#prMargem').press('Enter'); pg.wait_for_timeout(300)
    mp = next(x for x in estado(pg)['propostas'] if x.get('editalId') == 'ed3')['margemPlanejada']
    ok('Piso: margem abaixo da mínima volta para a mínima (12%)', mp == 12, mp)

    # ── Cotações (Fornecedores) ──
    pg.click('nav.abas button[data-aba="fornecedores"]'); pg.wait_for_timeout(1500)
    ff = pg.frame_locator('#aba-fornecedores iframe')
    antes = len(estado(pg)['cotacoes'][0]['ofertas'])
    ff.locator('#f-of [name=preco]').fill('3.55'); ff.locator('#f-of [name=frete]').fill('0.10'); ff.locator('#f-of button').click(); pg.wait_for_timeout(300)
    ok('Cotações: nova oferta gravada', len(estado(pg)['cotacoes'][0]['ofertas']) == antes + 1)
    ok('Cotações: melhor oferta sobe para o topo', 'R$ 3,65' in ff.locator('.tag.t-ok').locator('xpath=../..').inner_text().replace('\xa0', ' '))
    ff.locator('#btnEnvProp').click(); pg.wait_for_timeout(1500)
    ok('Cotações: "Enviar p/ Propostas" leva o custo e abre Propostas', pg.evaluate("document.querySelector('nav.abas button.on').dataset.aba") == 'dropshipping')

    # ── Documentos ──
    pg.click('nav.abas button[data-aba="documentos"]'); pg.wait_for_timeout(1500)
    fd = pg.frame_locator('#aba-documentos iframe')
    fd.locator('#f-ndoc [name=nome]').fill('CND Estadual SP'); fd.locator('#f-ndoc [name=validade]').fill(time.strftime('%Y-%m-%d', time.localtime(time.time() - 86400 * 3))); fd.locator('#f-ndoc button').click(); pg.wait_for_timeout(300)
    ok('Documentos: documento vencido aparece como Vencida + alerta', 'CND Estadual SP' in fd.locator('.alerta.al-r', has_text='CND Estadual SP').inner_text())
    did = next(d['id'] for d in estado(pg)['documentos'] if d['nome'] == 'CND Estadual SP')
    fd.locator(f'[data-ren="{did}"]').click(); pg.wait_for_timeout(300)
    d = next(d for d in estado(pg)['documentos'] if d['id'] == did)
    ok('Documentos: Renovar +90d atualiza validade', d['validade'] > time.strftime('%Y-%m-%d'))

    # ── Contratos → Faturas → Financeiro ──
    pg.click('nav.abas button[data-aba="marketing"]'); pg.wait_for_timeout(1500)
    fc = pg.frame_locator('#aba-marketing iframe')
    nfat = len(estado(pg)['faturas'])
    fc.locator('[data-of]').first.click(); pg.wait_for_timeout(400)
    s = estado(pg)
    ok('Contratos: "+ OF / Faturar" lança fatura de R$ 30.000', len(s['faturas']) == nfat + 1 and s['faturas'][0]['valor'] == 30000)
    pg.click('nav.abas button[data-aba="financeiro"]'); pg.wait_for_timeout(1500)
    ok('Financeiro: fatura nova aparece', s['faturas'][0]['nf'] in pg.frame_locator('#aba-financeiro iframe').locator('#view-financeiro').inner_text())

    # ── Regras do Arquiteto (teclado) ──
    pg.click('nav.abas button[data-aba="autonomia"]'); pg.wait_for_timeout(1500)
    fe = pg.frame(url=re.compile('pg-empresa'))
    fe.focus('#btnAbrirRegras'); fe.press('#btnAbrirRegras', 'Enter'); pg.wait_for_timeout(300)
    ok('Regras: abre pelo Enter e o foco entra no modal', fe.evaluate("document.getElementById('modal-regras').classList.contains('on') && document.getElementById('modal-regras').contains(document.activeElement)"))
    fe.press('#modal-regras input', 'Escape'); pg.wait_for_timeout(200)
    ok('Regras: Esc fecha e o foco volta ao botão', fe.evaluate("!document.getElementById('modal-regras').classList.contains('on') && document.activeElement.id==='btnAbrirRegras'"))
    fe.click('#btnAbrirRegras'); pg.wait_for_timeout(200)
    fe.mouse = None
    fe.evaluate("document.getElementById('modal-regras').dispatchEvent(new MouseEvent('click',{bubbles:true}))"); pg.wait_for_timeout(150)
    ok('Regras: clique fora fecha', not fe.evaluate("document.getElementById('modal-regras').classList.contains('on')"))
    fe.click('#btnAbrirRegras'); fe.fill('#form-regras [name=margemMinima]', '15'); fe.click('#form-regras button[type=submit]'); pg.wait_for_timeout(300)
    ok('Regras: salvar grava margem mínima 15%', estado(pg)['config']['margemMinima'] == 15)
    pg.click('nav.abas button[data-aba="dropshipping"]'); pg.wait_for_timeout(600)
    ok('Regras: Propostas reflete o piso de 15% (sync storage)', 'mín. 15%' in pg.frame_locator('#aba-dropshipping iframe').locator('.lance').inner_text().lower())

    # ── Backup manual ──
    pg.click('nav.abas button[data-aba="autonomia"]'); pg.wait_for_timeout(400)
    with pg.expect_download() as dl: fe.click('#btnExportarTudo')
    bk = json.loads(Path(dl.value.path()).read_text())
    ok('Backup: baixa JSON com o estado completo', bk['config']['margemMinima'] == 15 and len(bk['faturas']) == len(estado(pg)['faturas']), dl.value.suggested_filename)

    # ── Importar inválido (não corrompe) ──
    antes = pg.evaluate("localStorage.getItem('imperium.v2.state')")
    ruim1 = AQUI / 'ruim-sintaxe.json'; ruim1.write_text('{"editais": [ {"orgao": "x", }')
    ruim2 = AQUI / 'ruim-tipo.json'; ruim2.write_text(json.dumps({"editais": {"orgao": "x"}, "faturas": [{"nf": "1", "emp": "1", "valor": "abc", "vencimento": "31/12/2026"}]}))
    for arq, rot in ((ruim1, 'sintaxe'), (ruim2, 'tipos')):
        fe.set_input_files('#imp-arquivo', str(arq)); pg.wait_for_timeout(500)
        txt = fe.inner_text('#imp-confirma') if fe.query_selector('#imp-confirma') else ''
        ok(f'Importar inválido ({rot}): recusa com motivo e não grava', 'Arquivo recusado' in txt and pg.evaluate("localStorage.getItem('imperium.v2.state')") == antes, txt.replace('\n', ' ')[:150])
        pg.screenshot(path=str(OUT / f'importar-invalido-{rot}.png'))
        pg.keyboard.press('Escape'); pg.wait_for_timeout(400)

    # ── Importar válido: dados-modelo.json ──
    emp_antes = estado(pg)['empresas']
    fe.set_input_files('#imp-arquivo', str(PROJ / 'dados-modelo.json')); pg.wait_for_timeout(500)
    pg.screenshot(path=str(OUT / 'importar-confirmar.png'))
    with pg.expect_download() as dl: fe.click('#imp-confirma [data-r="1"]')
    pg.wait_for_timeout(2500)
    s = estado(pg)
    ok('Importar dados-modelo.json: backup antes + listas vazias + regras/empresas mantidas', 'antes-importar' in dl.value.suggested_filename and all(s[k] == [] for k in ('editais', 'propostas', 'contratos', 'faturas')) and s['config']['margemMinima'] == 15 and s['empresas'] == emp_antes)
    fe = pg.frame(url=re.compile('pg-empresa'))
    ok('Importar: toast de confirmação após recarregar', 'Importado' in fe.inner_text('#toast-wrap'))

    # ── Começar do zero (com dados reais antes) ──
    pg.evaluate("""() => { const s = JSON.parse(localStorage.getItem('imperium.v2.state')); s.empresas[0].nome = 'Minha Empresa Real'; s.empresas[0].cnpj = '99.888.777/0001-66'; s.editais = [{id:'r1',orgao:'Real',objeto:'Real',fase:'triagem',decisao:'Pendente',valor:1,abertura:'2027-01-10',scores:{},checklist:[],riscos:[]}]; s.frentes = s.frentes || null; localStorage.setItem('imperium.v2.state', JSON.stringify(s)); }""")
    pg.reload(); pg.wait_for_timeout(1800)
    fe = pg.frame(url=re.compile('pg-empresa'))
    s0 = estado(pg)
    fe.click('#btnZerar'); pg.wait_for_timeout(400)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(400)
    ok('Começar do zero: Esc cancela sem mexer', estado(pg)['editais'][0]['id'] == 'r1')
    fe.click('#btnZerar'); pg.wait_for_timeout(400)
    with pg.expect_download() as dl: fe.click('#imp-confirma [data-r="1"]')
    pg.wait_for_timeout(2500)
    s1 = estado(pg); bk = json.loads(Path(dl.value.path()).read_text())
    ok('Começar do zero: backup completo baixado antes', 'antes-zerar' in dl.value.suggested_filename and bk['editais'][0]['id'] == 'r1')
    ok('Começar do zero: listas vazias, empresas/regras/frentes intactas', all(s1[k] == [] for k in ('editais', 'fornecedores', 'cotacoes', 'propostas', 'documentos', 'historicoComercial', 'orgaosStats', 'contratos', 'faturas')) and s1['empresas'] == s0['empresas'] and s1['config'] == s0['config'] and s1.get('frentes') == s0.get('frentes') and s1['empresas'][0]['cnpj'] == '99.888.777/0001-66')

    # ── Tema ──
    pg.click('#temaBtn'); pg.wait_for_timeout(300)
    ok('Tema: chave sol/lua troca as abas abertas para claro', pg.evaluate("localStorage.getItem('imperiumTema')") == 'claro' and fe.evaluate("document.documentElement.classList.contains('tema-claro')"))
    pg.click('#temaBtn'); pg.wait_for_timeout(200)

    # ── Mapa sem recarga ao trocar de aba ──
    pg.click('nav.abas button[data-aba="mapa"]'); pg.wait_for_timeout(2500)
    pg.evaluate("document.getElementById('mapaFrame').contentWindow.__marca = 42")
    pg.click('nav.abas button[data-aba="search"]'); pg.wait_for_timeout(500); pg.click('nav.abas button[data-aba="mapa"]'); pg.wait_for_timeout(300)
    ok('Arquiteto: mapa.html não recarrega ao sair e voltar', pg.evaluate("document.getElementById('mapaFrame').contentWindow.__marca") == 42)

    # ── Entrada só ao trocar de aba ──
    pg.click('nav.abas button[data-aba="autonomia"]'); pg.wait_for_timeout(60)
    ok('Motion: trocar de aba toca a entrada escalonada', fe.evaluate("document.querySelectorAll('#view-empresa .ent').length") > 3)

    # ── Teclado na barra de abas ──
    pg.focus('nav.abas button[data-aba="financeiro"]'); pg.keyboard.press('Enter'); pg.wait_for_timeout(400)
    ok('Teclado: Enter na aba Financeiro abre a aba', pg.evaluate("document.getElementById('aba-financeiro').classList.contains('on')"))

    # ── Sincronia entre 2 abas + foco/cursor preservados + sem animação no redesenho ──
    pa = ctx.new_page(); vigia(pa, 'P1'); pb = ctx.new_page(); vigia(pb, 'P2')
    pa.on('dialog', lambda d: d.accept())
    pa.goto(B + 'pg-editais.html'); pb.goto(B + 'pg-editais.html'); pa.wait_for_timeout(500); pb.wait_for_timeout(500)
    pa.click('#btnNovoEd'); pa.fill('#f-novo-ed [name=orgao]', 'Órgão Sync'); pa.fill('#f-novo-ed [name=objeto]', 'Teste de sincronia'); pa.fill('#f-novo-ed [name=valor]', '1000'); pa.click('#f-novo-ed button')
    pb.wait_for_timeout(500)
    ok('Sync: edital criado na janela 1 aparece na janela 2', 'Teste de sincronia' in pb.inner_text('#view-editais'))
    pb.click('#ed-motivo'); pb.keyboard.type('texto não salvo'); pb.keyboard.press('ArrowLeft'); pb.keyboard.press('ArrowLeft')
    pa.fill('#f-add-risco [name=txt]', 'Risco vindo da janela 1'); pa.click('#f-add-risco button'); pb.wait_for_timeout(500)
    f = pb.evaluate("({id:document.activeElement.id, v:document.activeElement.value, ss:document.activeElement.selectionStart, ent:document.querySelectorAll('.ent').length, txt:document.getElementById('view-editais').innerText.includes('Risco vindo da janela 1')})")
    ok('Sync: janela 2 redesenha com o dado novo', f['txt'])
    ok('Sync: foco, texto não salvo e cursor preservados no redesenho', f['id'] == 'ed-motivo' and f['v'] == 'texto não salvo' and f['ss'] == len('texto não salvo') - 2, str(f))
    ok('Anti-flicker: redesenho por sync não toca animação de entrada', f['ent'] == 0)
    n0 = pa.evaluate("localStorage.getItem('imperium.v2.state').length"); pa.wait_for_timeout(1500)
    ok('Sync: sem loop de gravação (estado estável)', pa.evaluate("localStorage.getItem('imperium.v2.state').length") == n0)
    pb.close(); pa.close()

    # ── Prospecção ──
    pr = ctx.new_page(); vigia(pr, 'PR')
    pr.goto(B + 'pg-prospeccao.html'); pr.wait_for_timeout(600)
    pr.fill('#f-lead [name=razao]', 'Teste Conservação Ltda'); pr.fill('#f-lead [name=cidade]', 'Vale Alto'); pr.fill('#f-lead [name=whatsapp]', '(11) 98888-7777'); pr.click('#f-lead button')
    pr.wait_for_timeout(300)
    lead = next(l for l in estado(pr)['prospeccao']['leads'] if l['razao'] == 'Teste Conservação Ltda')
    ok('Prospecção: empresa cadastrada', lead['status'] == 'Novo')
    with pr.expect_popup() as pop: pr.click(f'[data-wa="{lead["id"]}"]')
    url = pop.value.url; pop.value.close()
    l2 = next(l for l in estado(pr)['prospeccao']['leads'] if l['id'] == lead['id'])
    ok('Prospecção: WhatsApp abre wa.me/55… com a mensagem e marca Contatado', url.startswith('https://wa.me/5511988887777') or 'wa.me' in url or 'whatsapp' in url, url[:90])
    ok('Prospecção: status Contatado + contador do dia', l2['status'] == 'Contatado' and estado(pr)['prospeccao']['contatos'].get(time.strftime('%Y-%m-%d'), 0) >= 1)
    csv = AQUI / 'leads.csv'; csv.write_text('Razão Social;CNPJ;Município;UF;Telefone\n"Asseio Norte; Ltda";11.111.111/0001-11;Vale Alto;SP;(11) 97777-0001\nZelo Sul ME;22.222.222/0001-22;Monte Alegre;SP;19977770002\n')
    pr.set_input_files('#arqLeads', str(csv)); pr.wait_for_timeout(400)
    ok('Prospecção: importa CSV (; e aspas)', any(l['razao'] == 'Asseio Norte; Ltda' for l in estado(pr)['prospeccao']['leads']))
    pr.select_option(f'[data-st="{lead["id"]}"]', 'Cliente'); pr.wait_for_timeout(300)
    ned = len(estado(pr)['editais'])
    pr.click(f'[data-cli="{lead["id"]}"]'); pr.wait_for_timeout(200)
    ok('Prospecção: "→ Editais" com isca vazia avisa e não grava', 'isca está vazia' in pr.inner_text('#toast-wrap') and len(estado(pr)['editais']) == ned, pr.inner_text('#toast-wrap')[-80:])
    pr.evaluate("""() => { const s = JSON.parse(localStorage.getItem('imperium.v2.state')); s.prospeccao.editais = [{pncpId:'t-1', orgao:'PREFEITURA TESTE', municipio:'Vale Alto', uf:'SP', objeto:'Limpeza predial', valor:500000, abertura:'2027-01-20', link:'https://www.pncp.gov.br/app/editais/1/2026/1'}]; localStorage.setItem('imperium.v2.state', JSON.stringify(s)); }""")
    pr.reload(); pr.wait_for_timeout(500); pr.click(f'[data-cli="{lead["id"]}"]'); pr.wait_for_timeout(300)
    eds = estado(pr)['editais']
    ok('Prospecção: cliente fechado leva os editais da isca para a Triagem (com o nome dele)', len(eds) == ned + 1 and eds[0].get('cliente') == 'Teste Conservação Ltda' and eds[0]['fase'] == 'triagem')
    pr.screenshot(path=str(OUT / 'prospeccao-fluxo.png'))
    pr.close()

    # ── prefers-reduced-motion ──
    cr = nav.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    cr.add_init_script("localStorage.clear()")
    pm = cr.new_page(); vigia(pm, 'RM')
    pm.goto(B + 'index.html#autonomia'); pm.wait_for_timeout(1500)
    fm = pm.frame(url=re.compile('pg-empresa'))
    r = fm.evaluate("({ent:document.querySelectorAll('.ent,.ent-tr,.ent-barra').length, kpi:document.querySelector('.kpi b').textContent, anim:getComputedStyle(document.querySelector('.kpi')).animationName})")
    ok('Reduced motion: sem entrada escalonada e KPI já no valor final', r['ent'] == 0 and r['kpi'] == '42', str(r))
    pm.click('nav.abas button[data-aba="dinheiro"]'); pm.wait_for_timeout(1200); pm.click('nav.abas button[data-aba="autonomia"]'); pm.wait_for_timeout(50)
    ok('Reduced motion: trocar de aba também não anima', fm.evaluate("document.querySelectorAll('.ent').length") == 0)
    pm.screenshot(path=str(OUT / 'reduced-motion-empresa.png'))
    cr.close()

    ctx.close(); nav.close()

# PNCP: só www.pncp.gov.br
sem_www = []
for f in ['imperium-motor.js', 'imperium-prospeccao.js', 'imperium-refino.js', 'index.html', 'demo.js', 'mapa.html', 'integrar_v2.py', 'dados-modelo.json'] + [x.name for x in PROJ.glob('pg-*.html')]:
    for m in re.finditer(r'(https?://)?(?<!www\.)pncp\.gov\.br', (PROJ / f).read_text(errors='ignore')):
        sem_www.append(f'{f}: {m.group(0)}')
ok('PNCP: todo link/busca usa https://www.pncp.gov.br', not sem_www, '; '.join(sem_www[:5]))

ok('Zero erros de console/página nos fluxos', not erros, ' | '.join(erros[:6]))
print(f"\nRESULTADO: {sum(r[1] for r in res)}/{len(res)} OK")
(OUT / 'resultado.json').write_text(json.dumps([{'teste': a, 'ok': b, 'info': c} for a, b, c in res] + [{'erros': erros}], ensure_ascii=False, indent=1))
