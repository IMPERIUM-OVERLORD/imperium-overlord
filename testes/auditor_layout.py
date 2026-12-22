#!/usr/bin/env python3
"""AUDITOR DE LAYOUT do IMPERIUM (22/12/2026, aprovado pelo Thiago: "isso é excelente").

Abre todas as abas no servidor local e acusa, sem olho humano:
  sobra       página mais larga que a tela (rolagem lateral)
  cortado     texto cortado dentro de caixa com overflow escondido (sem reticências)
  sobreposto  dois textos ocupando o mesmo lugar (botão em cima de botão etc.)
  ponto       percentual no formato inglês ("28.5%" em vez de "28,5%")
  caps        norma/lei crua em CAIXA ALTA solta na tela (padrão: selo conferido + "Base:" em letra normal)
e tira print de página inteira de cada aba (testes/prints/auditor-AAAAMMDD/).

Uso:   testes/.venv-pw/bin/python -I testes/auditor_layout.py [largura ...]      (padrão 1440; ex.: 1440 1000)
Saída: 0 = tudo limpo; 1 = achou problema (lista por aba). Requer o servidor em http://127.0.0.1:8091.
Falso positivo conhecido: Documentos "📄 × 01.01 · …" (o nome quebra linha e o retângulo dele abraça o ícone).
"""
import datetime, json, pathlib, sys
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8091/'
PAGS = ['empresa', 'search', 'prospeccao', 'fornecedores', 'editais', 'edital', 'propostas', 'readequada',
        'exequibilidade', 'garimpo', 'documentos', 'comercial', 'contratos', 'financeiro', 'mapa']
CHROME = pathlib.Path.home() / '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome'
CONHECIDOS = ['📄 × ']   # falsos positivos já conferidos por print

JS = r"""() => { const R = {sobra: document.documentElement.scrollWidth - innerWidth, cortado: [], sobreposto: [], ponto: [], caps: []};
 const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
 document.querySelectorAll('body *').forEach(e => { if (!vis(e) || e.closest('#mestre-bt')) return; const s = getComputedStyle(e), t = (e.innerText || '').trim();
   if (!e.children.length && t && e.scrollWidth > e.clientWidth + 2 && /hidden|clip/.test(s.overflowX) && s.textOverflow !== 'ellipsis' && !/INPUT|TEXTAREA|SELECT/.test(e.tagName)) R.cortado.push(e.tagName + ': ' + t.slice(0, 40));
   if (!e.children.length && t && /\b\d+\.\d+ ?%/.test(t)) R.ponto.push(t.slice(0, 60));
   if (e.children.length <= 2 && t.length >= 18 && t.length <= 220 && !/^(H1|H2|H3|BUTTON|TH|LABEL|OPTION)$/.test(e.tagName)) {
     const v = s.textTransform === 'uppercase' ? t.toUpperCase() : t, L = v.replace(/[^A-Za-zÀ-ú]/g, '');
     if (L.length && L.replace(/[^A-ZÀ-Ý]/g, '').length / L.length > .85 && /(LEI N|ART\. ?\d|DECRETO|IN SEGES|ACÓRDÃO)/.test(v)) R.caps.push(v.slice(0, 90)); } });
 // 22/12: retângulo realmente VISÍVEL (recortado pelos pais que rolam/escondem); texto escondido atrás de rodapé ou fora da área de rolagem não conta como sobreposto
 const rc = el => { let r = el.getBoundingClientRect(), L = r.left, T = r.top, R2 = r.right, B = r.bottom;
   for (let p = el.parentElement; p; p = p.parentElement) { const cs = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(cs.overflowX + cs.overflowY)) { const q = p.getBoundingClientRect(); L = Math.max(L, q.left); T = Math.max(T, q.top); R2 = Math.min(R2, q.right); B = Math.min(B, q.bottom); } }
   T = Math.max(T, 0); B = Math.min(B, innerHeight); return (R2 - L > 2 && B - T > 2) ? {left: L, top: T, right: R2, bottom: B} : null; };
 const folhas = [...document.querySelectorAll('b,span,small,label,td,th,h1,h2,h3,button,a,p')].filter(e => vis(e) && !e.children.length && (e.innerText || '').trim() && !e.closest('#mestre-bt'));
 for (let i = 0; i < folhas.length && R.sobreposto.length < 6; i++) { const a = rc(folhas[i]); if (!a) continue;
   for (let j = i + 1; j < Math.min(folhas.length, i + 40); j++) { if (folhas[i].contains(folhas[j]) || folhas[j].contains(folhas[i])) continue;
     const b = rc(folhas[j]); if (!b) continue; const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
     if (ox > 4 && oy > 4) { R.sobreposto.push(folhas[i].innerText.trim().slice(0, 25) + ' × ' + folhas[j].innerText.trim().slice(0, 25)); break; } } }
 R.caps = [...new Set(R.caps)]; return R; }"""


def main():
    larguras = [int(x) for x in sys.argv[1:]] or [1440]
    pasta = pathlib.Path(__file__).parent / 'prints' / ('auditor-' + datetime.date.today().strftime('%Y%m%d'))
    pasta.mkdir(parents=True, exist_ok=True)
    problemas = 0
    with sync_playwright() as p:
        nav = p.chromium.launch(executable_path=str(CHROME)) if CHROME.exists() else p.chromium.launch()
        for W in larguras:
            pg = nav.new_page(viewport={'width': W, 'height': 900}); erros = []
            pg.on('pageerror', lambda e: erros.append(str(e)[:150]))
            pg.goto(BASE + 'index.html', wait_until='load'); pg.wait_for_timeout(1500)   # carrega o estado (localStorage) uma vez
            print(f'== largura {W}px ==')
            for a in PAGS:
                pg.goto(BASE + ('mapa.html' if a == 'mapa' else f'pg-{a}.html'), wait_until='load'); pg.wait_for_timeout(2500 if a == 'mapa' else 1600)
                r = pg.evaluate(JS)
                r['sobreposto'] = [x for x in r['sobreposto'] if not any(x.startswith(c) for c in CONHECIDOS)]
                pg.screenshot(path=str(pasta / f'{a}-{W}.png'), full_page=(a != 'mapa'))
                achado = {k: v for k, v in r.items() if v and (k != 'sobra' or v > 0)}
                problemas += bool(achado)
                print(f'  {a:15s}', json.dumps(achado, ensure_ascii=False)[:500] if achado else 'ok')
            if erros: problemas += 1; print('  ERROS DE PÁGINA:', erros[:5])
            pg.close()
    print(f'\n{"LIMPO" if not problemas else f"{problemas} ABA(S) COM PROBLEMA"} · prints em {pasta}')
    return 1 if problemas else 0


if __name__ == '__main__':
    sys.exit(main())
