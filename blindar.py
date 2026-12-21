#!/usr/bin/env python3
"""09/12/2026: blinda (no PC do dono, localhost/127.0.0.1; o .zip aberto como arquivo continua travado, a trava de cópia fica desligada) a pasta publicada do demo (ofusca JS, codifica, barra cópia, aviso de direitos).
Uso: python3 -I blindar.py <pasta_origem> <pasta_destino>
Não altera a origem. Para se algo falhar (nada é publicado pela metade)."""
import base64, re, shutil, subprocess, sys, tempfile
from pathlib import Path

AVISO = '© 2026 Thiago Martins · BRAIN·THIAGO · Todos os direitos reservados. Cópia, redistribuição ou uso comercial proibidos sem autorização.'
TRAVA = ("(function(){if(/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname))return;document.documentElement.classList.add('trava');var p=function(e){e.preventDefault()},ok=function(t){return t&&t.closest&&t.closest('input,textarea,[contenteditable]')};"
         "document.addEventListener('contextmenu',p);document.addEventListener('dragstart',p);"
         "document.addEventListener('selectstart',function(e){if(!ok(e.target))p(e)});"
         "document.addEventListener('copy',function(e){if(!ok(document.activeElement))p(e)});"
         "document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;"
         "if(e.key==='F12'||(c&&(k==='u'||k==='s'||k==='p'))||(c&&e.shiftKey&&(k==='i'||k==='j'||k==='c'))){e.preventDefault();e.stopPropagation()}},true)})();")
CSS_TRAVA = 'html.trava body{-webkit-user-select:none;user-select:none}input,textarea,[contenteditable]{-webkit-user-select:text;user-select:text}'


def terser(codigo, modulo=False):
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
        f.write(codigo)
    cmd = ['terser', f.name, '-c', 'passes=2', '-m', '--comments', 'false'] + (['--module'] if modulo else [])
    r = subprocess.run(cmd, capture_output=True, text=True)
    Path(f.name).unlink()
    if r.returncode or not r.stdout.strip():
        sys.exit(f'ERRO terser: {r.stderr[:300]}')
    return r.stdout.strip()


def codificar(js):
    b = base64.b64encode(js.encode('utf-8')).decode()
    return f'/* {AVISO} */\n(function(){{var s="{b}";new Function(new TextDecoder().decode(Uint8Array.from(atob(s),function(c){{return c.charCodeAt(0)}})))()}})();\n'


def css_min(css):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = re.sub(r'\s*\n\s*', '', css)
    return f'/* {AVISO} */\n' + css


def html(texto):
    def troca(m):
        attrs, corpo = m.group(1) or '', m.group(2)
        if 'src=' in attrs or not corpo.strip() or ('type=' in attrs and 'module' not in attrs):
            return m.group(0)
        return f'<script{attrs}>{terser(corpo, "module" in attrs)}</script>'
    texto = re.sub(r'<script(\s[^>]*)?>(.*?)</script>', troca, texto, flags=re.S)
    cab = f'<meta name="copyright" content="{AVISO}"><style>{CSS_TRAVA}</style><script>{TRAVA}</script>'
    if texto.count('<head>') != 1:
        sys.exit('ERRO: <head> não encontrado uma vez só')
    return f'<!-- {AVISO} -->\n' + texto.replace('<head>', '<head>' + cab, 1)


def main(orig, dest):
    orig, dest = Path(orig), Path(dest)
    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(orig, dest)
    for p in dest.rglob('*'):
        if p.suffix == '.js':
            p.write_text(codificar(terser(p.read_text(encoding='utf-8'))), encoding='utf-8')
        elif p.suffix == '.css':
            p.write_text(css_min(p.read_text(encoding='utf-8')), encoding='utf-8')
        elif p.suffix == '.html':
            p.write_text(html(p.read_text(encoding='utf-8')), encoding='utf-8')
        else:
            continue
        print('blindado', p.relative_to(dest))
    (dest / 'LICENSE.txt').write_text(LICENCA, encoding='utf-8')


LICENCA = f"""BRAIN·THIAGO · Cérebro Digital (versão experimental)
{AVISO}

LICENÇA DE USO PESSOAL, NÃO EXCLUSIVA E INTRANSFERÍVEL

1. Este software, seu código, layout, textos, nomes, marcas e conteúdo são obra
   protegida pela Lei 9.610/98 (direitos autorais) e pela Lei 9.609/98 (programa
   de computador). Todos os direitos pertencem ao autor.
2. É permitido: abrir, usar e testar esta versão gratuita para fins pessoais e de avaliação.
3. É proibido, sem autorização por escrito do autor: copiar, modificar, descompilar,
   desofuscar, redistribuir, revender, sublicenciar, publicar como próprio ou usar
   qualquer parte deste material em produto ou serviço comercial.
4. Versões que geram renda são vendidas separadamente, com licença própria.
5. O uso deste software implica a aceitação destes termos.
"""

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
