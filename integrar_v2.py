#!/usr/bin/env python3
"""19/12/2026: incrementa o IMPERIUM (esta pasta) com o motor do v2 do AI Studio.
Fonte: _fonte-aistudio/imperium-v2.html (já com os 2 </script> corrigidos).
Gera imperium.css + imperium-motor.js e reescreve as 9 pg-*.html das abas.
As páginas antigas (só design) ficam guardadas em _design-v1/."""
import re, shutil, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
FONTE = AQUI / '_fonte-aistudio' / 'imperium-v2.html'
src = FONTE.read_text()

# ── 1. CSS: o <style> principal (o primeiro do arquivo) ──
css = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
css = "/* 19/12/2026: estilo das abas do IMPERIUM, vindo do v2 do AI Studio (integrar_v2.py) */\n" + css + """
/* dentro do IMPERIUM cada aba é uma página própria no iframe */
html,body{overflow:hidden}
.pagina{height:100vh;border:0!important;border-radius:0!important}
.acoes-sistema{position:fixed;right:18px;bottom:16px;z-index:40;display:flex;gap:6px;width:auto!important}
/* 19/12 22:2x: funil do Comercial sobrepunha (valor "R$ 18.000.000,00" não cabia na coluna de 90px): colunas no tamanho do texto */
.f-et{grid-template-columns:minmax(84px,110px) minmax(36px,1fr) max-content max-content!important}
.f-et .num,.f-et .mini{white-space:nowrap;text-align:right}
@media (max-width:900px){.f-et{grid-template-columns:minmax(76px,96px) minmax(30px,1fr) max-content!important}.f-et .mini{display:none}}
/* padrão Old Money dá zoom 1,3–1,5× no body: a página compensa a altura para rolar até o fim */
@media(min-width:1300px){html.om:not(.om-sem-zoom) .pagina{height:calc(100vh / 1.3)}}
@media(min-width:1800px){html.om:not(.om-sem-zoom) .pagina{height:calc(100vh / 1.5)}}
"""
(AQUI / 'imperium.css').write_text(css)

# ── 2. Motor: o último <script> (o IIFE principal) ──
js = src[src.rfind('<script>') + len('<script>'):src.rfind('</script>')]

def troca(velho, novo, obrig=True):
    global js
    if velho not in js:
        if obrig: sys.exit('NÃO ACHEI: ' + velho[:80])
        return
    js = js.replace(velho, novo, 1)

# 2a. sem o iframe do Arquiteto (o nosso Arquiteto é o mapa.html)
troca("""  const arqFrame = $('#frame-arquiteto');
  arqFrame.srcdoc = $('#tpl-arquiteto').textContent.replace(/<\\\\\\/script>/g, '<\\/script>');
  arqFrame.onload = () => setTimeout(syncArquiteto, 800);""", "  // 19/12: o Arquiteto do IMPERIUM é o mapa.html (sem iframe próprio aqui)")

# 2b. navegação: a aba desta página + troca de aba pelo IMPERIUM (página-mãe)
nav_ini = js.index('  const bts = $$(\'nav.tabs button\');')
nav_fim = js.index('  function renderAba(id) {')
js = js[:nav_ini] + """  // 19/12: cada aba do IMPERIUM é uma página; descobre qual é esta pelo #view-*
  const VIEW = document.querySelector('[id^="view-"]');
  let abaAtual = VIEW ? VIEW.id.slice(5) : 'empresa';
  const ABA_IMPERIUM = { empresa:'autonomia', editais:'dinheiro', propostas:'dropshipping', contratos:'marketing' };
  const SEL_KEY = 'imperium.v2.sel';
  function salvarSel() {
    try { localStorage.setItem(SEL_KEY, JSON.stringify({ editalSelId:UI.editalSelId, cotSelId:UI.cotSelId, propSelId:UI.propSelId, docEmp:UI.docEmp, contEmp:UI.contEmp, t:Date.now() })); } catch {}
  }
  function lerSel() {
    try { Object.assign(UI, JSON.parse(localStorage.getItem(SEL_KEY) || '{}')); } catch {}
  }
  lerSel();
  function abrirAba(k) {
    salvarSel();
    if (k === abaAtual) return renderAba(k);
    try {
      const b = parent.document.querySelector(`nav.abas button[data-aba="${ABA_IMPERIUM[k] || k}"]`);
      if (b) { b.click(); return; }
    } catch {}
    toast('Abra a aba ' + k + ' no IMPERIUM.');
  }
  // outra aba mudou os dados (ou a seleção): recarrega e redesenha esta
  addEventListener('storage', e => {
    if (e.key !== STORAGE_KEY && e.key !== SEL_KEY) return;
    try { STATE = Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || {}); } catch {}
    lerSel();
    renderAba(abaAtual);
  });

""" + js[nav_fim:]

# 2c. botões do sistema só existem na aba Empresa
for b in ('btnAbrirRegras', 'btnExportarTudo', 'btnResetDemo'):
    troca(f"$('#{b}').onclick =", f"($('#{b}') || {{}}).onclick =")

# 2c2. 20/12: "Começar do zero" (imperium-refino.js) grava semExemplos: o Search não mostra os 3 editais de exemplo
troca("  if (!UI.searchCache.length) UI.searchCache = [...SEARCH_EXEMPLOS];", "  if (!UI.searchCache.length && !STATE.semExemplos) UI.searchCache = [...SEARCH_EXEMPLOS];")

# 2c3. 20/12: base para dados reais: nada de número inventado nem erro com listas vazias / dados importados
SEM = "(STATE.semExemplos?0:{})"
troca("['Prospecção', UI.searchCache.length+12, 18000000, 100]", "['Prospecção', UI.searchCache.length+" + SEM.format(12) + ", STATE.semExemplos?UI.searchCache.reduce((s,c)=>s+(+c.valor||0),0):18000000, 100]")
troca("STATE.propostas.filter(p=>p.etapa==='Disputa').length+2,", "STATE.propostas.filter(p=>p.etapa==='Disputa').length+" + SEM.format(2) + ",")
troca("['Habilitação', ganhas.length+1,", "['Habilitação', ganhas.length+" + SEM.format(1) + ",")
troca("STATE.editais.filter(e=>e.decisao==='VAI COM IMPUGNAÇÃO').length, 420000, 14]", "STATE.editais.filter(e=>e.decisao==='VAI COM IMPUGNAÇÃO').length, " + SEM.format(420000) + ", 14]")
troca('<div class="f-bar" style="width:${w}%">', '<div class="f-bar" style="width:${qtd?w:6}%">')   # etapa vazia = barra mínima, não cheia
troca("/pagas.length) : 28;", "/pagas.length) : 0;")
troca(".toFixed(1) : '16.0';", ".toFixed(1) : '0.0';")
troca("const aut = Math.round((ag / tot) * 100);", "const aut = tot ? Math.round((ag / tot) * 100) : 0;")
troca("/ f.etapas.length)*100);", "/ (f.etapas.length||1))*100);")
troca("emp = STATE.empresas.find(e=>e.id===UI.docEmp);", "emp = STATE.empresas.find(e=>e.id===UI.docEmp) || STATE.empresas[0] || {id:'',nome:'Sem empresa',cnpj:'—',enq:''}; UI.docEmp = emp.id;")
troca("    const root = $('#view-contratos'), lista", "    if (!STATE.empresas.some(e=>e.id===UI.contEmp)) UI.contEmp = STATE.empresas[0]?.id || '';\n    const root = $('#view-contratos'), lista")
troca("'★'.repeat(f.pont)", "'★'.repeat(Math.max(0,Math.min(5,+f.pont||0)))")
troca("'★'.repeat(f.qual)", "'★'.repeat(Math.max(0,Math.min(5,+f.qual||0)))")
# 20/12: Reset Demo traz os exemplos de volta: avisa as outras abas para recarregarem (Search volta a ter os 3 exemplos)
troca("STATE = defaultState(); saveState();", "STATE = defaultState(); saveState(); try { localStorage.setItem('imperium.v2.recarregar', String(Date.now())); } catch {}")

# 2c4. 20/12: o backup automático do imperium-refino.js lê o estado vivo (inclusive os exemplos de fábrica nunca salvos)
troca("  let STATE;\n", "  let STATE;\n  window.__impEstado = () => STATE;\n")

# 2d. início e relógio (sem barra de endereço aqui)
troca("  abrirAba(location.hash.slice(1) || 'arquiteto');", "  renderAba(abaAtual);")
troca("setInterval(() => { const d=new Date(); $('#relogio').innerHTML", "setInterval(() => { const d=new Date(); if (!$('#relogio')) return; $('#relogio').innerHTML")

(AQUI / 'imperium-motor.js').write_text("/* 19/12/2026: motor das abas do IMPERIUM, vindo do v2 do AI Studio (integrar_v2.py).\n   Estado único no localStorage 'imperium.v2.state', compartilhado por todas as abas. */\n" + js)

# ── 3. Modal de regras (igual ao do v2) ──
modal = re.search(r'(<div id="modal-regras".*?</form>\s*</div>\s*</div>)', src, re.S).group(1)
# 20/12: alíquota padrão 11,33% com step="0.1" travava o "Salvar" (o navegador recusa valor fora do passo): passo livre
assert 'step="0.1"' in modal and 'step="10000"' in modal
modal = modal.replace('step="0.1"', 'step="any"').replace('step="10000"', 'step="any"')

PAGINAS = {
    'pg-empresa.html': ('empresa', 'Empresa'),
    'pg-search.html': ('search', 'Search'),
    'pg-editais.html': ('editais', 'Editais'),
    'pg-fornecedores.html': ('fornecedores', 'Fornecedores'),
    'pg-propostas.html': ('propostas', 'Propostas'),
    'pg-documentos.html': ('documentos', 'Documentos'),
    'pg-comercial.html': ('comercial', 'Comercial'),
    'pg-contratos.html': ('contratos', 'Contratos'),
    'pg-financeiro.html': ('financeiro', 'Financeiro'),
    'pg-prospeccao.html': ('prospeccao', 'Prospecção'),   # 20/12: aba nova (ideia do sócio), script próprio imperium-prospeccao.js
}
V = sys.argv[1] if len(sys.argv) > 1 else '1'
guarda = AQUI / '_design-v1'
guarda.mkdir(exist_ok=True)
for arq, (view, titulo) in PAGINAS.items():
    p = AQUI / arq
    if p.exists() and not (guarda / arq).exists() and view != 'prospeccao':   # 20/12: aba nova não tem design antigo
        shutil.copy2(p, guarda / arq)
    acoes = ''
    script = 'imperium-prospeccao.js' if view == 'prospeccao' else 'imperium-motor.js'
    if view == 'empresa':
        acoes = """<div class="acoes-sistema pagina" style="height:auto;padding:0;overflow:visible;background:none">
  <button class="leve sm" id="btnAbrirRegras">⚙ Regras do Arquiteto</button>
  <button class="leve sm" id="btnExportarTudo">⬇ Backup</button>
  <button class="leve sm" id="btnResetDemo">↺ Reset Demo</button>
</div>
"""
    p.write_text(f"""<!DOCTYPE html>
<html lang="pt-BR" class="om">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo} · IMPERIUM OVERLORD</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Orbitron:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="imperium.css?v={V}">
<link rel="stylesheet" href="padrao-oldmoney-frame.css?v={V}">
<link rel="stylesheet" href="imperium-claro.css?v={V}">
<link rel="stylesheet" href="imperium-refino.css?v={V}">
<script>/* 19/12/2026: padrão BRAINSTORM: tema da chave sol/lua (localStorage imperiumTema), lido ao abrir e quando muda em outra aba */
(function(){{const t=()=>{{const c=localStorage.getItem('imperiumTema')==='claro',h=document.documentElement;h.classList.toggle('tema-claro',c);h.classList.toggle('tema-escuro',!c);}};t();addEventListener('storage',e=>{{if(e.key==='imperiumTema')t();}});}})();</script>
</head>
<body>
<!-- 19/12/2026: aba {titulo} do IMPERIUM; conteúdo desenhado pelo imperium-motor.js (v2 do AI Studio). Design antigo em _design-v1/{arq} -->
<div id="view-{view}" class="pagina"></div>
{acoes}{modal if view != 'prospeccao' else ''}
<div id="toast-wrap" aria-live="polite"></div>
<script src="imperium-refino.js?v={V}"></script><!-- 20/12: antes do motor (adia redesenho de aba escondida); arquivo próprio -->
<script src="{script}?v={V}"></script>
</body>
</html>
""")
print('ok: imperium.css, imperium-motor.js e', len(PAGINAS), 'páginas; antigas em _design-v1/')
