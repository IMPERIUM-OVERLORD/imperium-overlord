#!/usr/bin/env python3
"""Ordem das abas do IMPERIUM (barra do index.html, MENU do mapa.html e pré-carga do imperium-refino.js). Backup *.ordem.bak."""
import json, re, shutil, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parent
# 20/12/2026: ordem do FLUXO DE LICITAÇÃO (decisão do Thiago): Arquiteto sempre 1º; depois as 4 abas do sócio; depois as do Thiago.
# Mudar a ordem = editar esta lista e rodar:  python3 -I ordenar_abas.py   (depois subir os ?v= de index.html/demo.js)
ORDEM_NAV = ["mapa",
             "readequada", "exequibilidade", "documentos", "garimpo",
             "autonomia", "search", "prospeccao", "dinheiro", "fornecedores", "dropshipping", "comercial", "marketing", "financeiro"]
ORDEM_MAPA = [k for k in ORDEM_NAV if k != "mapa"]
PAG = {"autonomia":"pg-empresa.html","search":"pg-search.html","prospeccao":"pg-prospeccao.html","dinheiro":"pg-editais.html","fornecedores":"pg-fornecedores.html","dropshipping":"pg-propostas.html","readequada":"pg-readequada.html","exequibilidade":"pg-exequibilidade.html","documentos":"pg-documentos.html","garimpo":"pg-garimpo.html","comercial":"pg-comercial.html","marketing":"pg-contratos.html","financeiro":"pg-financeiro.html"}
PAGINAS_MAPA = {k: PAG[k] for k in ORDEM_NAV if k in PAG}  # pré-carga na mesma ordem da barra
def backup(path):
    if path.exists(): shutil.copy2(path, path.with_suffix(path.suffix + ".ordem.bak"))
def reordenar_nav_texto(txt):
    m_nav = re.search(r'(<nav class="abas">)([\s\S]*?)(</nav>)', txt)
    if not m_nav: raise RuntimeError('<nav class="abas"> não encontrado.')
    inner = m_nav.group(2)
    rx_btn = re.compile(r'<button\b([^>]*\bdata-aba="([^"]+)"[^>]*)>(.*?)</button>(?:[ \t]*<!--[^\n]*-->)?', re.S)
    visiveis = {}; extras = []
    for m in rx_btn.finditer(inner):
        attrs, key = m.group(1), m.group(2)
        if re.search(r'\bhidden\b', attrs): continue
        visiveis[key] = m.group(0)
        if key not in ORDEM_NAV: extras.append(key)
    resto = re.sub(r'[ \t]*<button\b(?![^>]*\bhidden\b)[^>]*\bdata-aba="[^"]+"[^>]*>.*?</button>(?:[ \t]*<!--[^\n]*-->)?\r?\n?', '', inner, flags=re.S).lstrip("\r\n")
    ordem_final = [k for k in ORDEM_NAV if k in visiveis] + extras
    bloco_vis = "\n".join("  " + visiveis[k] for k in ordem_final)
    novo_nav = f"{m_nav.group(1)}\n{bloco_vis}\n{resto}{m_nav.group(3)}"
    return txt[:m_nav.start()] + novo_nav + txt[m_nav.end():]
def reordenar_mapa_texto(txt):
    m_menu = re.search(r'(<div class="hs-corpo menu-lista">)([\s\S]*?)(</div>)', txt)
    if not m_menu: return txt
    inner = m_menu.group(2)
    rx_btn = re.compile(r'<button\b[^>]*\bdata-imp="([^"]+)"[^>]*>.*?</button>', re.S)
    btns = {}; extras = []
    for m in rx_btn.finditer(inner):
        k = m.group(1); btns[k] = m.group(0)
        if k not in ORDEM_MAPA: extras.append(k)
    ordem_final = [k for k in ORDEM_MAPA if k in btns] + extras
    bloco = "\n".join("      " + btns[k] for k in ordem_final)
    return txt[:m_menu.start()] + f"{m_menu.group(1)}\n{bloco}\n    {m_menu.group(3)}" + txt[m_menu.end():]
def reordenar_refino_texto(txt):
    m = re.search(r'const PAGINAS = \{[^}]+\};', txt)
    if not m: return txt
    pares = ", ".join(f"{k}:'{v}'" for k, v in PAGINAS_MAPA.items())
    return txt[:m.start()] + f"const PAGINAS = {{ {pares} }};" + txt[m.end():]
for fname, fn in [("index.html", reordenar_nav_texto), ("mapa.html", reordenar_mapa_texto), ("imperium-refino.js", reordenar_refino_texto)]:
    p = ROOT / fname
    if p.exists():
        backup(p); p.write_text(fn(p.read_text(encoding="utf-8")), encoding="utf-8")
subprocess.run(["node", "--check", str(ROOT / "imperium-refino.js")], check=True)
print("OK: Ordem das abas corrigida em index.html, mapa.html, imperium-refino.js.")
