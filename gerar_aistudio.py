#!/usr/bin/env python3
"""19/12/2026: pacote do IMPERIUM OVERLORD para o Google AI Studio.
Gera, na Área de trabalho/IMPERIUM-AISTUDIO:
  - imperium.html           : o cérebro inteiro em UM arquivo (casca + 10 abas + mapa, tudo embutido)
  - PROMPT-AISTUDIO.md      : o pedido pronto para colar, com o script da arquitetura e o código embutido
Só LÊ esta pasta e o script da Área de trabalho. Rodar: python3 -I gerar_aistudio.py"""
import html, pathlib, re

AQUI = pathlib.Path(__file__).resolve().parent
DESK = pathlib.Path.home() / 'Área de trabalho'
SAIDA = DESK / 'IMPERIUM-AISTUDIO'
SCRIPT = DESK / 'IMPERIUM-OVERLORD-script.yaml'

LIC = (AQUI / 'lic.css').read_text(encoding='utf-8')

# chave, nome, cor, ícone 8x8 (a = cor, b = branco, d = cor 50%, c = fundo), página
ABAS = [
    ('arquiteto',    'Arquiteto',    '#fbbf24', '...bb...|...aa...|..a..a..|..a..a..|.aaaaaa.|.a....a.|a......a|a......a', 'mapa.html'),
    ('empresa',      'Empresa',      '#fbbf24', 'a..aa..a|aaaaaaaa|.aabbaa.|.aabbaa.|.aaaaaa.|.ab..ba.|.aaaaaa.|aaaaaaaa', 'pg-empresa.html'),
    ('search',       'Search',       '#a78bfa', '.aaaa...|a.bb.a..|ab...a..|a....a..|.aaaa...|....aa..|.....aa.|......aa', 'pg-search.html'),
    ('editais',      'Editais',      '#38bdf8', 'aaaaa...|a...aa..|a.bb.aa.|a.....a.|a.bbb.a.|a.....a.|a.bbb.a.|aaaaaaa.', 'pg-editais.html'),
    ('fornecedores', 'Fornecedores', '#fb923c', '........|aaaaa...|abbba.a.|abbbaaaa|abbbaaba|aaaaaaaa|.c..c..c|.a..a..a', 'pg-fornecedores.html'),
    ('propostas',    'Propostas',    '#2dd4bf', 'aaaaaaaa|ab....ba|a.b..b.a|a..bb..a|a......a|a......a|aaaaaaaa|........', 'pg-propostas.html'),
    ('documentos',   'Documentos',   '#60a5fa', '.aaaaaa.|aa....aa|aa....aa|aaaaaaaa|aaabbaaa|aaabbaaa|aaaaaaaa|.aaaaaa.', 'pg-documentos.html'),
    ('comercial',    'Comercial',    '#f472b6', 'aaaaaaaa|.aaaaaa.|..abba..|...aa...|...aa...|...aa...|...aa...|...bb...', 'pg-comercial.html'),
    ('contratos',    'Contratos',    '#fb7185', 'aaaaaa..|a....a..|a.bb.a..|a....a..|a.bb.bb.|a...bddb|aaaabddb|.....bb.', 'pg-contratos.html'),
    ('financeiro',   'Financeiro',   '#4ade80', '..aaaa..|.abbbba.|..aaaa..|.abbbba.|..aaaa..|.abbbba.|..aaaa..|........', 'pg-financeiro.html'),
]

def svg(cor, grade):
    r = []
    for y, lin in enumerate(grade.split('|')):
        for x, ch in enumerate(lin):
            f = {'a': cor, 'b': '#ffffff', 'd': cor, 'c': '#02060d'}.get(ch)
            if f:
                op = ' opacity=".5"' if ch == 'd' else ' opacity=".85"' if ch == 'b' else ''
                r.append(f'<rect x="{x}" y="{y}" width="1" height="1" fill="{f}"{op}/>')
    return f'<svg class="ico" viewBox="0 0 8 8" shape-rendering="crispEdges">{"".join(r)}</svg>'

def pagina(arq):
    s = (AQUI / arq).read_text(encoding='utf-8')
    if 'lic.css' in s:  # embute a folha comum
        s = s.replace('<link rel="stylesheet" href="lic.css">', f'<style>\n{LIC}\n</style>')
    assert 'href="lic.css"' not in s, arq
    return s

botoes = '\n'.join(
    f'    <button data-aba="{k}" style="--c:{c}"{" class=\"on\"" if i == 0 else ""}>{svg(c, g)}<span>{n}</span></button>'
    for i, (k, n, c, g, _) in enumerate(ABAS))
secoes = '\n'.join(
    f'  <section id="aba-{k}" class="aba{" on" if i == 0 else ""}"><iframe title="{n}" srcdoc="{html.escape(pagina(p), quote=True)}"></iframe></section>'
    for i, (k, n, c, g, p) in enumerate(ABAS))

CASCA = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>IMPERIUM OVERLORD · Central de Licitações</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&family=Orbitron:wght@600;700&display=swap" rel="stylesheet">
<style>
/* IMPERIUM OVERLORD: casca (barra de abas estilo navegador + área das abas) */
:root{{--bg:#02060d;--fg:#dcf2fc;--dim:#769bb0;--cy:#38bdf8;--teal:#2dd4bf;--borda:rgba(56,189,248,.16);--tb:#06111f}}
*{{box-sizing:border-box}}
html,body{{margin:0;height:100%;background:var(--bg);color:var(--fg);font:14px Inter,system-ui,sans-serif;overflow:hidden}}
header{{height:50px;display:flex;align-items:flex-end;gap:18px;padding:0 14px;background:#010409}}
.marca{{display:flex;align-items:center;gap:10px;height:100%;font:700 15px Orbitron,sans-serif;letter-spacing:.2em;color:#9be7ff;white-space:nowrap;text-shadow:0 0 12px rgba(56,189,248,.5)}}
.pulso{{width:9px;height:9px;border-radius:50%;background:var(--teal);box-shadow:0 0 10px var(--teal);animation:pulso 2s infinite}}
@keyframes pulso{{50%{{opacity:.35}}}}
nav{{display:flex;align-items:flex-end;height:100%;min-width:0;overflow-x:auto;scrollbar-width:none}}
nav button{{position:relative;flex:0 0 auto;height:36px;display:flex;align-items:center;gap:6px;padding:0 11px;border:0;border-radius:10px 10px 0 0;background:none;color:var(--dim);font:500 13px Inter,sans-serif;cursor:pointer}}
nav button:hover{{color:var(--fg);background:rgba(56,189,248,.07)}}
nav button.on{{color:#fff;background:linear-gradient(90deg,var(--c),#fff) top/100% 2px no-repeat,var(--tb);box-shadow:0 -6px 18px -8px var(--c)}}
nav button+button:not(.on)::before{{content:"";position:absolute;left:0;top:11px;height:14px;width:1px;background:rgba(118,155,176,.22)}}
.ico{{width:16px;height:16px;opacity:.8}}nav button.on .ico{{opacity:1;filter:drop-shadow(0 0 5px var(--c))}}
.ferr{{height:46px;display:flex;align-items:center;gap:12px;padding:0 14px;background:var(--tb);border-bottom:1px solid var(--borda)}}
.end{{flex:1;display:flex;align-items:center;gap:8px;height:32px;padding:0 14px;border-radius:99px;background:#02060d;border:1px solid var(--borda);font:13px 'JetBrains Mono',monospace;color:var(--dim)}}
.end b{{color:var(--fg);font-weight:500}}
.relogio{{font:12px 'JetBrains Mono',monospace;color:var(--dim)}}.relogio span{{color:var(--teal);margin-right:8px}}
main{{position:absolute;top:96px;left:0;right:0;bottom:0;padding:14px}}
.aba{{display:none;height:100%}}.aba.on{{display:block}}
.aba iframe{{width:100%;height:100%;border:1px solid var(--borda);border-radius:14px;background:var(--bg);display:block}}
</style>
</head>
<body>
<header>
  <div class="marca"><span class="pulso"></span>IMPERIUM OVERLORD</div>
  <nav>
{botoes}
  </nav>
</header>
<div class="ferr"><div class="end">imperium://<b id="rota">arquiteto</b></div><div class="relogio" id="relogio"></div></div>
<main>
{secoes}
</main>
<script>
// troca de aba (clique, #endereço e Ctrl+1..9)
const bts = [...document.querySelectorAll('nav button')];
function abrir(k) {{
  const b = bts.find(x => x.dataset.aba === k) || bts[0];
  bts.forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('.aba').forEach(s => s.classList.toggle('on', s.id === 'aba-' + b.dataset.aba));
  document.getElementById('rota').textContent = b.dataset.aba;
  history.replaceState(null, '', '#' + b.dataset.aba);
}}
bts.forEach(b => b.onclick = () => abrir(b.dataset.aba));
addEventListener('keydown', e => {{ if ((e.ctrlKey || e.metaKey) && /^[1-9]$/.test(e.key)) {{ e.preventDefault(); bts[+e.key - 1] && abrir(bts[+e.key - 1].dataset.aba); }} }});
abrir(location.hash.slice(1));
setInterval(() => {{ const d = new Date(); document.getElementById('relogio').innerHTML = `<span>ONLINE</span>${{d.toLocaleDateString('pt-BR')}} ${{d.toLocaleTimeString('pt-BR')}}`; }}, 1000);
</script>
</body>
</html>
'''

SAIDA.mkdir(exist_ok=True)
(SAIDA / 'imperium.html').write_text(CASCA, encoding='utf-8')

script = SCRIPT.read_text(encoding='utf-8') if SCRIPT.exists() else '(script não encontrado)'
abas_txt = '\n'.join(f'{i + 1}. **{n}**' for i, (k, n, *_r) in enumerate(ABAS))

PROMPT = f'''# PEDIDO PARA O GOOGLE AI STUDIO · IMPERIUM OVERLORD

## Quem você é
Você é um designer de produto e desenvolvedor front-end sênior. Vai evoluir o **IMPERIUM OVERLORD**, um "cérebro" (central de operação) de uma startup de **licitações públicas no Brasil** (Lei 14.133/2021).

## Quem usa
- **Arquiteto (Thiago):** desenha a estrutura, as regras, as margens e as automações.
- **Sócio:** opera as licitações no dia a dia dentro dessas regras.
- **Agentes de IA:** fazem o repetitivo (buscar, ler, cotar, calcular, avisar). A empresa é **autossuficiente**: a meta é que cada vez menos etapas dependam dos dois sócios.

## O que já existe (código embutido no fim deste pedido)
Um arquivo único, `imperium.html`, com uma barra de abas estilo navegador e 10 abas. Cada aba é uma página completa embutida num `iframe srcdoc`:
{abas_txt}

A aba **Arquiteto** tem um mapa 3D (three.js + 3d-force-graph via esm.sh) com o painel "FILTROS NEURAIS" à esquerda, que traz só filtros de licitação: Áreas da licitação, Fase do processo, Modalidade, Esfera, Portal, Prazo, Valor estimado e Benefício ME/EPP.
A aba **Search** busca editais reais na API pública do PNCP: `https://www.pncp.gov.br/api/consulta/v1/contratacoes/proposta`. Use sempre o endereço com **www**, porque o certificado só vale com ele.
As outras abas são **só layout, com dados de exemplo** (fictícios).

## Identidade visual (manter)
- Fundo `#02060d`, texto `#dcf2fc`, texto fraco `#769bb0`, ciano `#38bdf8`, verde-água `#2dd4bf`, âmbar `#fbbf24`, rosa `#fb7185`.
- Fontes: **Orbitron** nos títulos, **Inter** no texto, **JetBrains Mono** em números.
- Cartões de "vidro" escuro com borda ciano fina (`rgba(56,189,248,.16)`), cantos de 12 a 14 px.
- Ícones de abas em pixel art 8x8 (SVG), um por aba, com a cor própria da aba.
- Tom: central de comando premium, sério, sem cara de template.

## O que eu quero agora
1. Manter as **10 abas, na mesma ordem e com os mesmos nomes**, e a barra de abas estilo navegador.
2. Refinar o **design** de cada aba conforme a função dela na arquitetura abaixo (as 7 frentes). Por enquanto **só o visual**: pode usar dados de exemplo fictícios, sem nomes reais de pessoas.
3. Cada aba mostra no topo o selo da frente (ex.: "FRENTE 2"), um título, uma frase do que ela faz, indicadores (KPIs) e o conteúdo principal.
4. A aba **Empresa** mostra a autossuficiência: o ciclo (achar → decidir → cotar → precificar → disputar → executar → aprender), quem faz cada etapa (agente, sócio ou Arquiteto) e o % de autonomia.
5. Entregar **um arquivo HTML único**, sem dependências locais (só CDN), que abra direto no navegador.
6. **Não** inventar integrações com login, senha ou token. **Não** colocar dados pessoais.

## Arquitetura (script do Arquiteto)
```yaml
{script}
```

## Código atual (imperium.html)
```html
{CASCA}
```
'''
(SAIDA / 'PROMPT-AISTUDIO.md').write_text(PROMPT, encoding='utf-8')
print('ok', SAIDA, len(CASCA), len(PROMPT))
