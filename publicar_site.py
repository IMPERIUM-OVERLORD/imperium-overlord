#!/usr/bin/env python3
"""Publica o IMPERIUM no GitHub Pages com DADOS FICTÍCIOS no lugar dos pessoais da representante.

Decisão do Thiago (20/12/2026): no site público, CPF, RG, OAB, conta bancária e endereço residencial
da representante saem fictícios; no PC (~/Projetos/licitacao) continuam os reais (a proposta de verdade usa).
Os valores reais são lidos do PERFIL_GM em imperium-modelos.js: este script não guarda nenhum deles.

Uso: python3 -I publicar_site.py [--novo-historico]   (--novo-historico = 1 commit só, apaga o histórico do repo)
"""
import pathlib, re, subprocess, sys, time, urllib.request
from pathlib import Path

SRC = Path(__file__).resolve().parent
PUB = Path.home() / '.cache' / 'imperium-publicacao'
REPO = 'IMPERIUM-OVERLORD/imperium-overlord'
SITE = 'https://imperium-overlord.github.io/imperium-overlord/'
EXCLUIR = ['.git', 'README.md', '.nojekyll', '*.bak*', '__pycache__', '_fonte-aistudio/imperium-v2-PARCIAL.html',
           '_aistudio/', 'testes/prints/', 'testes/.venv-pw/',   # 22/12: ambiente do auditor (184 MB) só local
           'testes/ruim-*.json', 'testes/leads.csv',
           # 20/12: dossiê de habilitação da GM (certidões, CNH, balanços) = só local; o site recebe imperium-docs.js vazio
           'documentos-gm/', 'documentos_gm.py', 'imperium-docs.js']
TEXTO = {'.js', '.html', '.json', '.css', '.py', '.md', '.txt', '.csv', '.yaml', '.yml'}
FICT = {'repCpf': '123.456.789-09', 'repRg': '0000000', 'agencia': '0000', 'conta': '000.000.000-0', 'operacao': '0000',
        'oab': '00000', 'repEnd': 'Rua Exemplo, 100, Centro, Belém/PA, CEP 66000-000'}


def sh(*a, **k):
    return subprocess.run(a, check=True, text=True, capture_output=True, **k).stdout


def reais():
    js = (SRC / 'imperium-modelos.js').read_text(encoding='utf-8')
    bloco = js[js.index('PERFIL_GM'):][:4000]
    v = {k: re.search(rf"\b{k}: '([^']*)'", bloco).group(1) for k in ('repCpf', 'repRg', 'agencia', 'conta', 'operacao', 'repEnd')}
    v['oab'] = re.search(r"OAB/[A-Z]{2} (\d+)", bloco).group(1)
    return v


def trocas(r):
    f, dig = FICT, lambda s: re.sub(r'\D', '', s)
    t = [(r['repCpf'], f['repCpf']), (dig(r['repCpf']), dig(f['repCpf'])), (r['repRg'], f['repRg']),
         (r['conta'], f['conta']), (dig(r['conta']), dig(f['conta'])), (r['repEnd'], f['repEnd']),
         (r'(OAB/[A-Z]{2}\s*)' + r['oab'], r'\g<1>' + f['oab'])]
    # agência e operação são números curtos (aparecem em desenhos SVG): só em contexto bancário
    for k, ctx in (('agencia', [r'(agencia["\']?\s*:\s*["\'])', r'(\bAg\.?\s*)', r'(Ag[êe]ncia:?\s*)']),
                   ('operacao', [r'(operacao["\']?\s*:\s*["\'])', r'(\bOp\.?\s*)', r'(Opera[çc][ãa]o:?\s*)'])):
        t += [(c + re.escape(r[k]) + r'\b', r'\g<1>' + f[k]) for c in ctx]
    return t


def licitacao_em_validacao():
    """21/12/2026: o Thiago pôs o IMPERIUM no cérebro como o neurônio Licitação, status 'validando', e pediu que nada suba até ele validar."""
    nota = pathlib.Path.home() / 'basic-memory' / 'thiago' / 'licitacao.md'
    if not nota.exists(): return False
    m = re.search(r'^status:\s*(\S+)', nota.read_text(encoding='utf-8', errors='ignore').split('---')[1] if nota.read_text(encoding='utf-8', errors='ignore').startswith('---') else '', re.M)
    return bool(m and m.group(1).strip('"\'') == 'validando')


def main():
    if licitacao_em_validacao():
        print('PARADO: o neurônio Licitação está em VALIDAÇÃO (~/basic-memory/thiago/licitacao.md, status: validando).')
        print('O Thiago pediu que nada do IMPERIUM suba até ele validar. Quando ele validar, troque o status para ativo.')
        sys.exit(3)
    r = reais()
    if not PUB.exists():
        sh('gh', 'repo', 'clone', REPO, str(PUB), '--', '-q')
    sh('git', '-C', str(PUB), 'fetch', '-q', 'origin')   # pasta só do publicador: parte sempre do que está no GitHub
    sh('git', '-C', str(PUB), 'reset', '-q', '--hard', 'origin/main')
    sh('rsync', '-a', '--delete', *[f'--exclude={e}' for e in EXCLUIR], f'{SRC}/', f'{PUB}/')
    (PUB / 'imperium-docs.js').write_text('/* dossiê de habilitação: só na cópia local do IMPERIUM */\nwindow.__IMP_DOCS = null;\n', encoding='utf-8')
    regras = trocas(r)
    for p in PUB.rglob('*'):
        if '.git' in p.parts or not p.is_file() or p.suffix.lower() not in TEXTO:
            continue
        s0 = s = p.read_text(encoding='utf-8', errors='surrogateescape')
        for a, b in regras:
            s = re.sub(a, b, s) if a.startswith('(') else s.replace(a, b)
        if s != s0:
            p.write_text(s, encoding='utf-8', errors='surrogateescape')
    # trava: nenhum dado real pode sobrar em arquivo nenhum (texto ou binário)
    alvos = [r['repCpf'], re.sub(r'\D', '', r['repCpf']), r['repRg'], r['conta'], r['repEnd'], 'OAB/PA ' + r['oab']]
    sobra = [str(p.relative_to(PUB)) for p in PUB.rglob('*') if p.is_file() and '.git' not in p.parts
             and any(a.encode() in p.read_bytes() for a in alvos)]
    if sobra:
        sys.exit(f'PARADO: dado pessoal real ainda em {sobra}. Nada foi publicado.')
    if (PUB / 'documentos-gm').exists() or 'window.__IMP_DOCS = null;' not in (PUB / 'imperium-docs.js').read_text(encoding='utf-8'):
        sys.exit('PARADO: o dossiê de habilitação da GM ia para o site público. Nada foi publicado.')
    if '--seco' in sys.argv:
        return print(sh('git', '-C', str(PUB), 'diff', '--stat'))
    msg = sys.argv[sys.argv.index('-m') + 1] if '-m' in sys.argv else 'Atualiza o IMPERIUM'
    git = lambda *a: sh('git', '-C', str(PUB), '-c', 'user.name=IMPERIUM-OVERLORD',
                        '-c', 'user.email=IMPERIUM-OVERLORD@users.noreply.github.com', *a)
    if '--novo-historico' in sys.argv:
        git('checkout', '-q', '--orphan', 'novo'); git('add', '-A'); git('commit', '-q', '-m', msg)
        git('branch', '-D', 'main'); git('branch', '-m', 'main'); git('push', '-q', '--force', 'origin', 'main')
    else:
        git('add', '-A')
        if not sh('git', '-C', str(PUB), 'status', '--porcelain').strip():
            return print('Nada mudou: site já está igual.')
        git('commit', '-q', '-m', msg); git('push', '-q', 'origin', 'main')
    print('Enviado:', sh('git', '-C', str(PUB), 'log', '--oneline', '-1').strip(), '| aguardando o GitHub Pages...')
    # no ar = o GitHub Pages terminou o build DESTE commit e o site serve o fictício, não o real
    head = sh('git', '-C', str(PUB), 'rev-parse', 'HEAD').strip()
    for _ in range(60):
        try:
            b = sh('gh', 'api', f'repos/{REPO}/pages/builds/latest', '--jq', '.status + " " + .commit').split()
            if b == ['built', head]:
                js = urllib.request.urlopen(f'{SITE}imperium-modelos.js?nc={time.time()}', timeout=20).read().decode()
                if FICT['repCpf'] in js and r['repCpf'] not in js:
                    return print('NO AR:', SITE)
        except Exception:
            pass
        time.sleep(10)
    sys.exit('Enviado, mas o site ainda não mostrou a versão nova em 6 min.')


if __name__ == '__main__':
    main()
