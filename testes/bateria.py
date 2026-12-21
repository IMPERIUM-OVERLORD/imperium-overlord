"""Bateria headless do IMPERIUM: 10 abas x temas x estados. Uso: bateria.py <fase> [estados=exemplo,vazio]
Grava prints em scratchpad/prints/<fase>/ e o relatório em prints/<fase>/relatorio.json."""
import json, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8091/'
FASE = sys.argv[1]
ESTADOS = (sys.argv[2] if len(sys.argv) > 2 else 'exemplo').split(',')
OUT = Path(__file__).parent / 'prints' / FASE
OUT.mkdir(parents=True, exist_ok=True)
ABAS = [('mapa', 'arquiteto'), ('autonomia', 'empresa'), ('search', 'search'), ('prospeccao', 'prospeccao'), ('dinheiro', 'editais'),
        ('fornecedores', 'fornecedores'), ('dropshipping', 'propostas'), ('documentos', 'documentos'),
        ('comercial', 'comercial'), ('marketing', 'contratos'), ('financeiro', 'financeiro')]
CFG = {"margemMinima": 12, "corteAderencia": 70, "despesasAdm": 5, "custoCapitalMes": 1.5, "aliq1": 6.0, "aliq2": 11.33, "aliq3": 14.5, "metaMensal": 800000}
EMPRESAS = [{"id": "1", "nome": "Empresa 1", "cnpj": "11.222.333/0001-01", "regime": "Simples Nacional", "enq": "EPP", "teto": 4800000, "fatAnual": 2150000},
            {"id": "2", "nome": "Empresa 2", "cnpj": "22.333.444/0001-02", "regime": "Lucro Presumido", "enq": "ME", "teto": 4800000, "fatAnual": 1420000},
            {"id": "3", "nome": "Empresa 3", "cnpj": "33.444.555/0001-03", "regime": "Lucro Real", "enq": "Normal", "teto": None, "fatAnual": 5900000}]
VAZIO = {"semExemplos": True, "config": CFG, "empresas": EMPRESAS,
         "editais": [], "fornecedores": [], "cotacoes": [], "propostas": [], "documentos": [],
         "historicoComercial": [], "orgaosStats": [], "contratos": [], "faturas": []}
RUINS = ['NaN', 'undefined', 'Infinity', '[object Object]']

rel = []
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/home/scalper/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for estado in ESTADOS:
        for tema in ('escuro', 'claro'):
            for chave, nome in ABAS:
                ctx = nav.new_context(viewport={'width': 1440, 'height': 900})
                init = f"localStorage.setItem('imperiumTema','{tema}');"
                if estado == 'vazio':
                    init += f"if(!sessionStorage.getItem('_ini')){{localStorage.setItem('imperium.v2.state',{json.dumps(json.dumps(VAZIO))});localStorage.removeItem('imperium.v2.sel');sessionStorage.setItem('_ini','1');}}"
                else:
                    init += "if(!sessionStorage.getItem('_ini')){localStorage.removeItem('imperium.v2.state');localStorage.removeItem('imperium.v2.sel');sessionStorage.setItem('_ini','1');}"
                ctx.add_init_script(init)
                pg = ctx.new_page()
                erros = []
                pg.on('console', lambda m, e=erros: m.type == 'error' and e.append('console: ' + m.text[:300]))
                pg.on('pageerror', lambda x, e=erros: e.append('pageerror: ' + str(x)[:300]))
                pg.on('requestfailed', lambda r, e=erros: e.append(f'requestfailed: {r.url[:160]} {r.failure}'))
                pg.on('response', lambda r, e=erros: r.status >= 400 and e.append(f'http {r.status}: {r.url[:160]}'))
                pg.goto(BASE + 'index.html#' + chave, wait_until='load')
                pg.wait_for_timeout(4500 if chave == 'mapa' else 2600)
                texto = ''
                if chave != 'mapa':
                    fr = pg.frame_locator(f'#aba-{chave} iframe')
                    try:
                        texto = fr.locator('[id^="view-"]').inner_text(timeout=4000)
                    except Exception as ex:
                        erros.append(f'sem conteúdo: {ex}'[:200])
                ruins = [r for r in RUINS if r in texto]
                arq = OUT / f'{estado}-{tema}-{nome}.png'
                pg.screenshot(path=str(arq))
                rel.append({'estado': estado, 'tema': tema, 'aba': nome, 'erros': erros, 'ruins': ruins, 'chars': len(texto), 'print': arq.name})
                print(f"{estado:7} {tema:6} {nome:12} erros={len(erros)} ruins={ruins} chars={len(texto)}", flush=True)
                for e in erros[:6]: print('    ', e)
                ctx.close()
    nav.close()
(OUT / 'relatorio.json').write_text(json.dumps(rel, ensure_ascii=False, indent=1))
tot = sum(len(r['erros']) for r in rel); ru = sum(len(r['ruins']) for r in rel)
print(f'TOTAL: {len(rel)} verificações, {tot} erros, {ru} textos quebrados')
