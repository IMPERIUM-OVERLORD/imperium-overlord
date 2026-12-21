#!/usr/bin/env python3
"""19/12/2026: traz o card CÉREBRO do BRAINSTORM (previa-neuro-telemetria.html, 15/12) para o mapa do IMPERIUM.
Filtros, configurações e números moram dentro do card, num MENU; OPERAÇÃO = atalhos das abas do IMPERIUM.
Backup: mapa.html.bak-20261219-card. Rodar uma vez (confere se já foi aplicado)."""
import re, shutil, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
M = AQUI / 'mapa.html'
ORIG = Path.home() / 'QG-Cerebro/CEREBRO-VISUAL-QG/previa-neuro-telemetria.html'
h = M.read_text()
if 'data-hs="menu"' in h:
    sys.exit('já aplicado')
bak = AQUI / 'mapa.html.bak-20261219-card'
if not bak.exists():
    shutil.copy2(M, bak)

o = ORIG.read_text().split('\n')
css_orig = '\n'.join(o[290:311] + o[488:500] + o[699:767])  # seções do card, MENU e card tecnológico (15/12)

def corta(ini, fim):
    """tira o trecho [ini, fim] (inclusive) de h e devolve"""
    global h
    a = h.index(ini); b = h.index(fim, a) + len(fim)
    pedaco = h[a:b]; h = h[:a] + h[b:]
    return pedaco

# pedaços que entram no card
stats = corta('  <div id="stats">—</div>\n', '\n')
barra = corta('  <nav id="barra" class="vidro" aria-label="Controles">', '  </nav>\n')
h = h.replace('  </div>\n</aside>\n<button id="bFiltrosAbrir"', '  </div>\n<!--FSFIM--></aside>\n<button id="bFiltrosAbrir"', 1)
fscroll = corta('  <div class="f-scroll">', '<!--FSFIM-->').replace('<!--FSFIM-->', '')
h = h.replace('<aside id="filtros" class="vidro" aria-label="Filtros">', '<aside id="filtros" class="vidro recolhido" aria-label="Filtros" hidden><!-- 19/12: os filtros moram no card CÉREBRO -->', 1)

# barra no formato do original: LAYOUT/FOCO seletores, EXIBIR interruptores, AÇÕES em grade
barra = barra.replace('<div class="grp"><span>LAYOUT', '<div class="grp seg"><span>LAYOUT').replace('<div class="grp"><span>FOCO', '<div class="grp seg"><span>FOCO')
btn = {k: v for v, k in re.findall(r'(<button id="(b\w+)"[^>]*>.*?</button>)', barra)}
exibir = ''.join(btn[k] for k in ('bRot', 'bNomes', 'bSug', 'bGirar') if k in btn)
acoes = ''.join(btn[k] for k in ('bAjuste', 'bInspirar', 'bExpandir', 'bVoltar', 'bGlobal') if k in btn)
a = barra.index('    <div class="grp">\n'); b = barra.index('    </div>\n  </nav>')
barra = barra[:a] + f'    <div class="grp exibir"><span>EXIBIR</span>{exibir}</div>\n    <div class="grp acoes"><span>AÇÕES</span>{acoes}</div>\n' + barra[b + len('    </div>\n'):]

ABAS = [('autonomia', '🏛 Empresa'), ('search', '⌕ Search'), ('dinheiro', '▤ Editais'), ('fornecedores', '⛟ Fornecedores'),
        ('dropshipping', '✉ Propostas'), ('documentos', '🗂 Documentos'), ('comercial', '◎ Comercial'), ('marketing', '✒ Contratos'), ('financeiro', '₿ Financeiro')]
operacao = ''.join(f'<button type="button" data-imp="{k}">{t}</button>' for k, t in ABAS)

menu = f"""  <!-- 19/12/2026: MENU dentro do CÉREBRO, igual ao BRAINSTORM (15/12): tudo num card só, fechado até abrir -->
  <section class="hud-sec menu" data-hs="menu">
    <button class="hs-cab" type="button"><i>◆</i>MENU<em>▸</em></button>
    <div class="hs-corpo">
  <section class="hud-sec sub" data-hs="op">
    <button class="hs-cab" type="button"><i>◇</i><span>OPERAÇÃO<small>as 9 frentes do IMPERIUM</small></span><em>▸</em></button>
    <div class="hs-corpo menu-lista">{operacao}</div>
  </section>
  <section class="hud-sec sub" data-hs="filtros">
    <button class="hs-cab" type="button"><i>◇</i>FILTROS NEURAIS<em>▸</em></button>
    <div class="hs-corpo">
{fscroll}    </div>
  </section>
  <section class="hud-sec sub" data-hs="config">
    <button class="hs-cab" type="button"><i>◇</i>CONFIGURAÇÕES<em>▸</em></button>
    <div class="hs-corpo">
{barra}    </div>
  </section>
  <section class="hud-sec sub" data-hs="numeros">
    <button class="hs-cab" type="button"><i>◇</i>NÚMEROS<em>▸</em></button>
    <div class="hs-corpo">
{stats}    </div>
  </section>
    </div>
  </section>
"""
fim_hud = h.index('</header>', h.index('<header id="hud"'))
h = h[:fim_hud] + menu + h[fim_hud:]
# EEG sem a legenda, como no original
h = h.replace('    <div id="eegtxt"><span>EEG · TELEMETRIA</span><span>ONLINE</span></div>\n', '', 1)

css = f"""
/* ═══ 19/12/2026: card CÉREBRO do BRAINSTORM (cópia das regras de 15/12 da previa-neuro-telemetria.html) ═══ */
{css_orig}
#filtros,#bFiltrosAbrir{{display:none!important}}
#hud .menu-lista button{{width:100%}}
"""
i = h.index('</style></head>')
h = h[:i] + css + h[i:]

js = """<script>// 19/12/2026: seções do card CÉREBRO abrem/fecham; OPERAÇÃO troca a aba do IMPERIUM (página-mãe)
document.querySelectorAll('#hud .hs-cab').forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('aberta')));
document.querySelectorAll('#hud [data-imp]').forEach(b => b.addEventListener('click', () => {
  try { parent.document.querySelector(`nav.abas button[data-aba="${b.dataset.imp}"]`).click(); } catch (e) {}
}));
</script>
</body>"""
h = h[:h.rindex('</body>')] + js + h[h.rindex('</body>') + len('</body>'):]
# a gaveta antiga procurava os filtros no painel solto
h = h.replace("sc = document.querySelector('#filtros .f-scroll')", "sc = document.querySelector('#hud .f-scroll')")
M.write_text(h)

d = AQUI / 'demo.js'
dj = d.read_text()
if "mapa.html?v=10" in dj:
    d.write_text(dj.replace("mapa.html?v=10", "mapa.html?v=11"))
print('ok: card CÉREBRO com MENU; mapa v=11; backup', bak.name)
