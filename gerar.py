#!/usr/bin/env python3
"""Monta o DEMO WEB do BRAIN·THIAGO (thiagojson.github.io/cerebro): cérebro atual + conteúdo "como eu ganho dinheiro com ele".
Só LÊ os originais (QG e mapa 3D); escreve tudo nesta pasta. Rodar: python3 -I gerar.py"""
import json, pathlib, re, shutil, sys

HOME = pathlib.Path.home()
QG = HOME / 'Projetos/qg/public'
MAPA = HOME / 'QG-Cerebro/CEREBRO-VISUAL-QG/previa-neuro-telemetria.html'
GRAFO = HOME / 'Projetos/cerebro/dados/grafo.json'
AQUI = pathlib.Path(__file__).resolve().parent

def troca(s, velho, novo, conta=1):
    n = s.count(velho)
    if n != conta:
        sys.exit(f'ERRO: esperado {conta}x, achei {n}x: {velho[:80]!r}')
    return s.replace(velho, novo)

# ── 1. casca do QG ──
for f in ['qg.css', 'tema-brain.css', 'shell-brain.css', 'abas-chrome.css', 'empresa.css', 'abas-chrome.js']:
    shutil.copyfile(QG / f, AQUI / f)
s = (QG / 'index.html').read_text(encoding='utf-8')
s = re.sub(r'href="/([a-z-]+\.css)\?v=[^"]*"', r'href="\1"', s)
s = troca(s, '<link rel="stylesheet" href="empresa.css">', '<link rel="stylesheet" href="empresa.css">\n<link rel="stylesheet" href="demo.css?v=30">')
ini = s.index('<main>'); fim = s.index('</main>') + len('</main>')
abas = re.findall(r'data-aba="([a-z0-9]+)"', s[:ini])
main = '<main>\n' + '\n'.join(
    f'  <section id="aba-{a}" class="aba{" on" if a == "mapa" else ""}">' + ('<iframe id="mapaFrame" title="Cérebro"></iframe>' if a == 'mapa' else '') + '</section>'
    for a in abas) + '\n</main>'
s = s[:ini] + main + s[fim:]
ini = s.index('<script src="/qg.js'); fim = s.index('</body>')
s = s[:ini] + '<script src="demo.js?v=34"></script>\n<script src="abas-chrome.js"></script>\n<script src="app_celular.js?v=1"></script>\n<script src="tour.js?v=3"></script>\n' + s[fim:]
s = troca(s, '<a class="fora" href="http://127.0.0.1:5173" target="_blank">', '<a class="fora" href="#">')
s = troca(s, '</body>', (AQUI / 'carta.html').read_text(encoding='utf-8') + '</body>')  # carta de apresentação (some ao fechar)
(AQUI / 'index.html').write_text(s, encoding='utf-8')

# ── 2. mapa 3D ──
m = MAPA.read_text(encoding='utf-8')
m = m.replace(' (pedido do Thiago)', '')
m = troca(m, '<script src="/sistema.js?v=1"></script>\n', '')
m = troca(m, "let MODO_DEMO = location.protocol === 'file:' || new URLSearchParams(location.search).has('demo');", 'let MODO_DEMO = true;')
m = troca(m, "const ESC = await fetch('/escritorio-linhas.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);", 'const ESC = null;')
m = troca(m, "let E = ESC; try { E = await (await fetch('/escritorio-linhas.json', { cache: 'no-store' })).json(); } catch { }", 'let E = ESC;')
m = m.replace("'brain.prefs'", "'demo-neuro.prefs'").replace("'brain.pos'", "'demo-neuro.pos'").replace("'thiago'", "'centro'")
m = troca(m, 'body.demo .badge-demo{display:inline-block}', 'body.demo .badge-demo{display:none}')
m = troca(m, '    <button data-aba="escritorio">🏢 Escritório</button>\n', '')
m = troca(m, '(serviço <code>cerebro-vigia-rede</code>): a cada 5 s, entradas nas portas abertas vindas de fora da rede local e do Tailscale. Cada IP avisa 1 vez por hora.',
          ': a cada 5 s confere quem entra pelas portas abertas. Cada endereço avisa 1 vez por hora.')
m = troca(m, '<pre>POST http://127.0.0.1:4777/api/cerebro/sinal ', '<pre>POST /api/cerebro/sinal ')
m = troca(m, '{"titulo":"Lead novo: Padaria X","regiao":"social","alvo":"vitrine-viva-negocio","origem":"n8n:leads","tags":["lead"]}',
          '{"titulo":"Estímulo novo: som alto","regiao":"talamo","alvo":"t:filtro","origem":"n8n:sentidos","tags":["percepção"]}')
m = troca(m, '(<code>127.0.0.1:4777</code>)', '')
m = troca(m, "Device: 'Dispositivo'", "Device: 'Estrutura'")
m = troca(m, '<a href="http://127.0.0.1:5678" target="_blank" rel="noopener">', '<a href="#" onclick="return false">')

exec(open('/home/scalper/Projetos/cerebro-demo-web/conteudo_web.py').read())
ini = m.index('<script>window.SUBN='); fim = m.index('</script>', ini) + len('</script>')
m = m[:ini] + '<script>window.SUBN=' + json.dumps(SUBN, ensure_ascii=False) + ';</script>' + m[fim:]

m, n = re.subn(r"<script>window\.SUBN\['[^']*'\]=.*?</script>\n?", '', m, flags=re.S)
m, n2 = re.subn(r'<script>window\.ALERTAS=.*?</script>', '<script>window.ALERTAS=[];</script>', m, flags=re.S)
if not (n and n2): sys.exit(f'ERRO: blocos extras não achados ({n}, {n2})')
ini = m.index('const CAPACIDADES = ['); fim = m.index('];', ini) + 2
m = m[:ini] + CAPS + m[fim:]

G = json.loads(GRAFO.read_text(encoding='utf-8'))
regioes = G['regioes']
for r in regioes:
    r['papel'] = PAPEL[r['id']]
feixes = [{'id': f'feixe-{i}', 'source_id': r['source_id'], 'target_id': r['target_id'], 'type': 'RELATED_TO', 'source': 'derivado',
           'peso': r.get('peso', 1), 'description': 'feixe de conexões entre as duas regiões', 'metadata': {'feixe': (r.get('metadata') or {}).get('feixe', 1)}}
          for i, r in enumerate(x for x in G['relations'] if x['source_id'].startswith('regiao:') and x['target_id'].startswith('regiao:'))]
dados = (AQUI / 'dados_mapa.js').read_text(encoding='utf-8').replace('__REGIOES__', json.dumps(regioes, ensure_ascii=False)).replace('__FEIXES__', json.dumps(feixes, ensure_ascii=False))
ini = m.index('function dadosDemo() {'); fim = m.index('\n}\n', ini) + 3
m = m[:ini] + dados + m[fim:]
(AQUI / 'mapa.html').write_text(m, encoding='utf-8')

# ── 3. trava: nada pessoal nem chamada ao servidor real ──
for nome in ['index.html', 'mapa.html', 'demo.js']:
    t = (AQUI / nome).read_text(encoding='utf-8')
    for p in ['Tailscale', 'Padaria', 'Dr. Juan', 'Juan', 'Iguatemi', '@gmail', 'sistema.js', '/qg.js', "fetch('/escritorio", '127.0.0.1:4777', '127.0.0.1:5678', 'Stamford', '203.0.113', '192.168.', '100.94.']:
        if p in t:
            sys.exit(f'ERRO: sobrou "{p}" em {nome}')
print('ok', [p.name for p in sorted(AQUI.iterdir())])

# ── 4. páginas reais (09/12/2026: o Thiago quer as abas IGUAIS às dele: Avatares, Edição, X1, Vozes) ──
import urllib.request
def api(rota):
    with urllib.request.urlopen('http://127.0.0.1:4777' + rota, timeout=10) as r:
        return json.loads(r.read().decode('utf-8'))
LIMPA = [('método Dr. Juan', 'método foto→vídeo'), ('fechou o Dr. Juan', 'fechou um cliente'), ('Dr. Juan', 'cliente'), ('Método do Thiago', 'Método próprio'), ('Thiago', 'você')]
def limpo(obj):
    t = json.dumps(obj, ensure_ascii=False)
    for a, b in LIMPA: t = t.replace(a, b)
    return json.loads(t)
def stub(mapa, posts):
    return ('<script>/* demo: dados fixos no lugar da API do QG */(()=>{const G=' + json.dumps(mapa, ensure_ascii=False) + ',P=' + json.dumps(posts, ensure_ascii=False) +
            ';window.fetch=async(u,o={})=>{u=String(u).split("?")[0];const m=(o.method||"GET").toUpperCase();const d=m==="POST"&&u in P?P[u]:G[u];'
            'if(d===undefined)return new Response("{}",{status:404});return new Response(JSON.stringify(d),{status:200,headers:{"content-type":"application/json"}})};})();</script>')
def pagina(orig, destino, mapa, posts=None, trocas=()):
    t = (QG / orig).read_text(encoding='utf-8')
    t = t.replace('<script src="/sistema.js?v=1"></script>', '').replace('href="/tema-brain.css?v=1"', 'href="tema-brain.css"')
    for a, b in trocas: t = troca(t, a, b)
    t = troca(t, '</head>', stub(mapa, posts or {}) + '</head>')
    (AQUI / destino).write_text(t, encoding='utf-8')

# Avatares: galeria do elenco (cabeça de feijão + Open Peeps). As seções de produção (prévias/thumbs dos cortes, marca do canal) ficam fora: são do canal.
AV = AQUI / 'avatares'; (AV / 'feijao').mkdir(parents=True, exist_ok=True)
lista = json.loads((QG / 'avatares/avatares.json').read_text(encoding='utf-8')); fei = json.loads((QG / 'avatares/feijao/feijao.json').read_text(encoding='utf-8'))
for a in lista:
    for ext in ('png', 'svg'): shutil.copyfile(QG / f'avatares/{a["id"]}.{ext}', AV / f'{a["id"]}.{ext}')
for a in fei: shutil.copyfile(QG / f'avatares/{a["id"]}.png', AV / f'{a["id"]}.png')
pagina('avatares.html', 'pg-avatares.html', {'/avatares/feijao/feijao.json': fei, '/avatares/avatares.json': lista}, trocas=[
    (re.search(r'<div class="g"><h2>🎬 Prévias.*?<div class="g" id="g"></div>', (QG / 'avatares.html').read_text(encoding='utf-8'), re.S).group(0), '<div class="g" id="g"></div>'),
    ('src="/avatares/${a.id}.png"', 'src="avatares/${a.id}.png"'), ('href="/avatares/${a.id}.png"', 'href="avatares/${a.id}.png"'), ('href="/avatares/${a.id}.svg"', 'href="avatares/${a.id}.svg"')])

t = (AQUI / 'pg-avatares.html').read_text(encoding='utf-8')
t, n = re.subn(r"const MK = \[.*?\];\ndocument\.getElementById\('mk'\)\.innerHTML = .*?\.join\(''\);\n", '', t, flags=re.S)
if n != 1: sys.exit('ERRO: bloco MK')
(AQUI / 'pg-avatares.html').write_text(t, encoding='utf-8')

# Edição: catálogo real de modelos/paletas/fontes (sem os vídeos de prévia, que são do canal)
ed = limpo(api('/api/edicao'))
for mdl in ed.get('modelos', []): mdl['tem_video'] = False
pagina('edicao.html', 'pg-edicao.html', {'/api/edicao': ed}, trocas=[('<iframe src="/montar.html"', '<iframe src="about:blank"')])

# 09/12 22:2x: celular abre como 'site para computador' (o mesmo site, encolhido na tela); a decisão mais nova vence o modo app
t = (AQUI / 'index.html').read_text(encoding='utf-8')
t = troca(t, '<meta name="viewport" content="width=device-width,initial-scale=1">', '<meta name="viewport" content="width=1440">')
(AQUI / 'index.html').write_text(t, encoding='utf-8')

t = (AQUI / 'mapa.html').read_text(encoding='utf-8')  # 09/12: mapa no celular
t = troca(t, '</head>', '<style>' + (AQUI / 'mapa_celular.css').read_text(encoding='utf-8') + (AQUI / 'mapa_paineis.css').read_text(encoding='utf-8') + '</style></head>')
t = troca(t, "const baixo = gv ? H - gv.getBoundingClientRect().top : 0;", "const baixo = gv && getComputedStyle(gv).display !== 'none' ? H - gv.getBoundingClientRect().top : 0;", 2)  # 09/12: gaveta fechada = área livre inteira (sem isso a câmera ia a NaN)
t = troca(t, 'livreH = (H - baixo) * .80', 'livreH = (H - baixo) * .66')  # 09/12: folga para a barra de botões no topo
t = troca(t, 'let girar = PREF.girar !== false, parado = Date.now();', 'let girar = true, parado = Date.now() - 25000;')  # 09/12: já nasce girando devagar
t = troca(t, 'c.autoRotateSpeed = .35;', 'c.autoRotateSpeed = .25;')
t = troca(t, '</body>', '<script>' + (AQUI / 'mapa_paineis.js').read_text(encoding='utf-8') + '</script></body>')
(AQUI / 'mapa.html').write_text(t, encoding='utf-8')

# X1: mesma tela; a resposta de exemplo é fixa
X1R = {'cliente': '', 'leitura': {'temperatura': 'morno', 'potencial': 'alto', 'etapa': 'objeção', 'trava': 'adiamento', 'proximo_passo': 'Trazer o custo de esperar e fechar com um passo pequeno hoje.'},
       'conselho': 'Quem diz "vou pensar" quase sempre está pesando o risco, não o preço. O cérebro dá mais peso ao que pode perder do que ao que pode ganhar.',
       'respostas': [{'titulo': 'Resposta 1 · custo de esperar', 'texto': 'Faz sentido pensar com calma. ‖ Só um ponto: o que muda para você se começar hoje, e o que fica parado a cada semana sem decidir?', 'porque': 'Desconto temporal: deixa o ganho de agora concreto.'},
                     {'titulo': 'Resposta 2 · passo pequeno', 'texto': 'Tranquilo. ‖ Para te ajudar a decidir, que tal um primeiro passo pequeno ainda hoje, sem compromisso com o resto?', 'porque': 'Reduz o risco percebido (aversão à perda).'}]}
pagina('x1.html', 'pg-x1.html', {'/api/x1/clientes': []}, {'/api/x1': X1R})
t = (AQUI / 'pg-x1.html').read_text(encoding='utf-8')  # 09/12: 5 testes grátis + biblioteca de objeções
t = troca(t, '</head>', '<script>' + (AQUI / 'x1_demo.js').read_text(encoding='utf-8') + '</script></head>')
(AQUI / 'pg-x1.html').write_text(t, encoding='utf-8')

# Vozes: mesma tela, com os áudios de amostra copiados
VZ = HOME / '.local/share/estilos-claude/vozes'; shutil.copytree(VZ, AQUI / 'vozes', dirs_exist_ok=True)
voz, pron = api('/api/voz'), api('/api/voz/pronuncia')
for vz in voz['vozes']: shutil.copyfile(VZ / vz['arquivo'], AQUI / 'vozes' / f"{vz['n']}.mp3")
pagina('vozes.html', 'pg-vozes.html', {'/api/voz': voz, '/api/voz/pronuncia': pron}, {'/api/voz': voz, '/api/voz/pronuncia': pron, '/api/voz/testar': {'ok': True}})
t = (AQUI / 'pg-vozes.html').read_text(encoding='utf-8').replace("'/vozes/", "'vozes/").replace('"/vozes/', '"vozes/').replace('`/vozes/', '`vozes/')
(AQUI / 'pg-vozes.html').write_text(t, encoding='utf-8')
for nome in ['pg-avatares.html', 'pg-edicao.html', 'pg-x1.html', 'pg-vozes.html']:
    t = (AQUI / nome).read_text(encoding='utf-8')
    for p in ['Dr. Juan', 'Thiago', 'sistema.js', 'previas-cortes', 'thumbs-cortes', 'cenario_']:
        if p in t: sys.exit(f'ERRO: sobrou "{p}" em {nome}')
print('páginas reais ok')
