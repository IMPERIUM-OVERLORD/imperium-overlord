#!/usr/bin/env python3
"""20/12/2026: o IMPERIUM de hoje (o mesmo do :8091) em UM arquivo HTML, para corrigir no Google AI Studio.
Saída: ~/Área de trabalho/IMPERIUM-AISTUDIO/IMPERIUM-ENVIAR-AISTUDIO.txt (o único que vai; PDFs opcionais como argumentos)
  e _aistudio/imperium-overlord.html (abre no navegador)
- CSS e JS locais embutidos; as 11 páginas (mapa + 10 abas) viram blob: na hora de abrir a aba.
- Só LÊ o projeto. Mudou alguma página = rodar de novo:  python3 -I empacotar_aistudio.py
(O gerar_aistudio.py é o pacote antigo de 19/12, do design v1.)"""
import base64, json, pathlib, re, subprocess, sys

AQUI = pathlib.Path(__file__).resolve().parent
SAIDA = AQUI / '_aistudio' / 'imperium-overlord.html'   # para abrir no navegador (NÃO vai para o AI Studio)
ENVIAR = pathlib.Path.home() / 'Área de trabalho' / 'IMPERIUM-AISTUDIO' / 'IMPERIUM-ENVIAR-AISTUDIO.txt'  # o ÚNICO arquivo que vai
PDFS = [pathlib.Path(a) for a in sys.argv[1:]]  # PDFs opcionais: o texto deles vai no fim do mesmo arquivo
PAGINAS = ['mapa.html'] + [f'pg-{x}.html' for x in
           'edital empresa search prospeccao editais fornecedores propostas documentos comercial contratos financeiro garimpo readequada exequibilidade'.split()]


def ler(nome):
    return (AQUI / nome).read_text(encoding='utf-8')


def trocar(s, velho, novo, nome):
    assert s.count(velho) == 1, f'{nome}: esperava 1 ocorrência de {velho!r}, achei {s.count(velho)}'
    return s.replace(velho, novo)


def js_seguro(s):  # </script> dentro do código fecharia o bloco
    return re.sub(r'</(script)', r'<\\/\1', s, flags=re.I)


# ajustes de endereço: em blob: o pathname não termina em pg-x.html e a página não acha os arquivos pelo nome
AJUSTES = {
    # versão do mapa lida do próprio demo.js (sobe a cada mudança do mapa; não fixar o número aqui)
    'demo.js': [(re.search(r"mf\.src = 'mapa\.html\?v=\d+'", (AQUI / 'demo.js').read_text(encoding='utf-8')).group(0), "mf.src = __impURL('mapa.html')"),
                ('src="${REAL[k]}"', 'src="${__impURL(REAL[k])}"')],
    'imperium-refino.js': [('/\\/pg-[a-z]+\\.html/.test(location.pathname)', '(window.__IMP_PG === 1 || /\\/pg-[a-z]+\\.html/.test(location.pathname))'),
                           ('src="${PAGINAS[k]}"', 'src="${__impURL(PAGINAS[k])}"')],
    # 20/12: o painel 📚 Mestre carrega o saber sob demanda; no pacote ele vem da casca (guardado 1 vez só)
    'imperium-mestre.js': [("if (window.IMP_SABER) return ok(window.IMP_SABER);",
                            "if (!window.IMP_SABER && parent.__impArq) (0, eval)(parent.__impArq('imperium-saber.js')); if (window.IMP_SABER) return ok(window.IMP_SABER);")],
}
SEMPRE_COMUM = {'imperium-saber.js'}  # 385 KB: o mapa e as abas usam o mesmo, então vai 1 vez no pacote


COMUM = {}  # arquivos que as 10 abas repetem: guardados 1 vez, colados na página quando ela abre


def embutir(html, nome, comum=False):
    def css(m):
        arq = m.group(1).split('?')[0]
        if comum:
            COMUM[arq] = ler(arq)
            return f'<style>/*@IMP:{arq}*/</style>'
        return f'<style>/* {arq} */\n{ler(arq)}\n</style>'

    def js(m):
        attrs, arq = m.group(1) + m.group(3), m.group(2).split('?')[0]
        cod = ler(arq)
        for v, n in AJUSTES.get(arq, []):
            cod = trocar(cod, v, n, arq)
        if comum or arq in SEMPRE_COMUM:
            COMUM[arq] = cod
            return f'<script{attrs}>/*@IMP:{arq}*/</script>'
        return f'<script{attrs}>/* {arq} */\n{js_seguro(cod)}\n</script>'

    html = re.sub(r'<link rel="stylesheet" href="(?!https?:)([^"]+)">', css, html)
    html = re.sub(r'<script([^>]*?) src="(?!https?:)([^"]+)"([^>]*)></script>', js, html)
    sobra = [r for r in re.findall(r'(?:src|href)="([^"#]+)"', html) if not re.match(r'(https?:|data:|mailto:|javascript:|//|\$\{)', r)]
    return html, sobra


def favicon(html):
    for arq in ('marca/favicon-32.png', 'marca/favicon-16.png', 'marca/apple-touch-icon.png'):
        dado = 'data:image/png;base64,' + base64.b64encode((AQUI / arq).read_bytes()).decode()
        html = html.replace(f'href="{arq}"', f'href="{dado}"')
    html = re.sub(r'\s*<link rel="manifest"[^>]*>', '', html)
    return re.sub(r'\s*<link rel="(?:shortcut )?icon" href="favicon\.ico"[^>]*>', '', html)


paginas = {}
for p in PAGINAS:
    h, sobra = embutir(ler(p), p, comum=p.startswith('pg-'))
    assert not sobra, f'{p}: arquivo local não embutido: {sobra}'
    if p.startswith('pg-'):
        h = trocar(h, '<head>', '<head>\n<script>window.__IMP_PG = 1;</script>', p)
    paginas[p] = h

casca, sobra = embutir(favicon(ler('index.html')), 'index.html')
assert not sobra, f'index.html: arquivo local não embutido: {sobra}'
ponte = ('<script>/* páginas das abas embutidas: cada uma vira blob: na 1ª vez que a aba abre */\n'
         f'const __IMP_PAGINAS = {js_seguro(json.dumps(paginas, ensure_ascii=False))};\n'
         f'const __IMP_ARQ = {js_seguro(json.dumps(COMUM, ensure_ascii=False))};\n'
         'const __IMP_BLOB = {};\n'
         'function __impArq(a) { return __IMP_ARQ[a]; }\n'
         'function __impURL(n) { n = String(n).split(/[?#]/)[0];\n'
         '  if (!__IMP_PAGINAS[n]) return n;\n'
         "  return __IMP_BLOB[n] || (__IMP_BLOB[n] = URL.createObjectURL(new Blob([__IMP_PAGINAS[n].replace(/\\/\\*@IMP:([^*]+)\\*\\//g, (m, a) => '/* ' + a + ' */\\n' + __IMP_ARQ[a])], { type: 'text/html' }))); }\n"
         '</script>\n')
# 20/12: a ponte (1 MB+) vai DEPOIS do <meta charset>: antes dele o navegador não acha a codificação e mostra 'Ã©'
_mc = casca.index('<meta charset="utf-8">')   # a do <head>: scripts embutidos podem ter a mesma string (ex.: a janela do kit em imperium-edital.js)
assert _mc < casca.index('<script'), 'index.html: a meta charset do <head> tem de vir antes de qualquer script'
casca = casca[:_mc] + '<meta charset="utf-8">\n' + ponte + casca[_mc + len('<meta charset="utf-8">'):]

SAIDA.parent.mkdir(parents=True, exist_ok=True)
SAIDA.write_text(casca, encoding='utf-8')
print(f'{SAIDA}  ({SAIDA.stat().st_size // 1024} KB, {len(paginas)} páginas embutidas)')

# 20/12: versão em TEXTO para o AI Studio (o .html acima tem 1 linha gigante de JSON e trava o upload)
LISTA = ['index.html'] + PAGINAS
for p in LISTA:
    for r in re.findall(r'(?:src|href)="([^"?#]+\.(?:css|js))', ler(p)):
        if not r.startswith('http') and r not in LISTA:
            LISTA.append(r)
TXT = ENVIAR; TXT.parent.mkdir(parents=True, exist_ok=True)
cab = ['IMPERIUM OVERLORD · código-fonte completo (versão de 20/12/2026, a mesma que roda em produção)',
       'Como se liga: index.html é a casca (barra de abas). Cada aba abre uma página em <iframe>: Arquiteto = mapa.html;',
       'Empresa = pg-empresa.html, Search = pg-search.html, Prospecção = pg-prospeccao.html, Editais = pg-editais.html,',
       'Fornecedores = pg-fornecedores.html, Propostas = pg-propostas.html, Documentos = pg-documentos.html,',
       'Comercial = pg-comercial.html, Contratos = pg-contratos.html, Financeiro = pg-financeiro.html.',
       'Estado único no localStorage "imperium.v2.state" (motor em imperium-motor.js); as abas sincronizam pelo evento storage.',
       'Ao devolver correções: devolva SÓ os arquivos alterados, cada um inteiro, com o mesmo cabeçalho ===== ARQUIVO: nome =====.',
       'No fim vêm os PDFs de referência (edital/proposta) em texto, com o cabeçalho ===== PDF: nome =====.' if PDFS else '',
       '', 'ARQUIVOS: ' + ', '.join(LISTA) + ''.join(f', {x.name}' for x in PDFS), '']
TXT.write_text('\n'.join(cab) + ''.join(f'\n===== ARQUIVO: {p} =====\n{ler(p)}\n===== FIM: {p} =====\n' for p in LISTA)
               + ''.join(f'\n===== PDF: {x.name} =====\n' + subprocess.run(['pdftotext', '-layout', str(x), '-'], capture_output=True, text=True, check=True).stdout
                         + f'\n===== FIM: {x.name} =====\n' for x in PDFS), encoding='utf-8')
print(f'{TXT}  ({TXT.stat().st_size // 1024} KB, {len(LISTA)} arquivos + {len(PDFS)} PDFs)')
