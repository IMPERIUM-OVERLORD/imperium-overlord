#!/usr/bin/env python3
"""19/12/2026: tema CLARO do IMPERIUM, no mesmo esquema do BRAINSTORM (~/Projetos/qg/dados/gerar_tema_claro.py, 12–15/12).
Lê os CSS escuros e gera só as cores trocadas, presas numa classe:
  tema-claro.css     → moldura (barra de abas/endereço), preso em body.din-claro
  imperium-claro.css → páginas das abas (imperium.css), preso em html.tema-claro
O mapa (Arquiteto) fica escuro, como o Cérebro do BRAINSTORM ("deixar como estava", 15/12).
Rodar de novo sempre que mexer nas cores: python3 -I gerar_tema_claro.py"""
import importlib.util, pathlib, re

AQUI = pathlib.Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('tc', pathlib.Path.home() / 'Projetos/qg/dados/gerar_tema_claro.py')
tc = importlib.util.module_from_spec(spec); spec.loader.exec_module(tc)   # mesma conversão de cor do BRAINSTORM


def prefixa_html(sel):
    out = []
    for s in re.split(r',(?![^(]*\))', sel):
        s = s.strip()
        if not s: continue
        if s.startswith(':root'): out.append(tc.P + s[5:])
        elif re.match(r'html\b', s): out.append(tc.P + s[4:])
        elif re.match(r'body\b', s): out.append(f'{tc.P} body' + s[4:])
        else: out.append(f'{tc.P} {s}')
    return ','.join(out)


# 23/12/2026: o tema preto e branco virou o oficial e o claro foi afinado à mão; regerar apagaria esses ajustes
import sys
if '--forcar' not in sys.argv: sys.exit('PARADO: tema-claro.css e imperium-claro.css agora são editados à mão. Só com --forcar.')


def gera(fontes, prefixo, saida, extra, so_html=False):
    tc.P = prefixo
    if so_html: tc.prefixa = prefixa_html
    partes = [f'/* GERADO por gerar_tema_claro.py (19/12/2026): não editar à mão; ajustes finos no fim */']
    for f in fontes:
        partes.append(f'/* ── {f} ── */\n' + tc.converte(re.sub(r'/\*.*?\*/', '', (AQUI / f).read_text(), flags=re.S)))
    partes.append(extra)
    # 23/12: a chave sol/lua já tem cor própria para o claro; a inversão automática estragava
    (AQUI / saida).write_text(re.sub(r'(?m)^body\.din-claro #temaBtn[^\n]*\n', '', '\n'.join(partes)))
    print(saida, sum(len(p) for p in partes))


EXTRA_MOLDURA = """
/* ajustes finos da moldura no claro */
body.din-claro{background:#eef2f7}
body.din-claro .omni input:not(:focus)::placeholder{color:transparent} /* o texto de exemplo só aparece digitando (abas-chrome.css:86) */
body.din-claro .faixa .marca b{background:linear-gradient(90deg,#0f172a,#0e7490 60%,#0d9488)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
"""
EXTRA_PAGINAS = """
/* ajustes finos das abas no claro: fundos de vidro e botões com gradiente escuro */
html.tema-claro body{background:#f4f7fb}
html.tema-claro .pagina{background:#f4f7fb!important}
html.tema-claro .caixa,html.tema-claro .kpi,html.tema-claro .col,html.tema-claro .passo{background:#ffffff!important;box-shadow:0 1px 3px rgba(15,23,42,.06)}
html.tema-claro .card,html.tema-claro .prop,html.tema-claro .doc-chk{background:#f8fafc!important}
html.tema-claro .pagina input,html.tema-claro .pagina select{background:#fff!important;color:#0f172a!important}
html.tema-claro .pagina button{background:linear-gradient(180deg,#e0f2fe,#bae6fd)!important;color:#075985!important}
html.tema-claro .pagina button.leve,html.tema-claro .subabas button{background:transparent!important;color:#334155!important}
html.tema-claro .pagina button.ok{background:linear-gradient(180deg,#ccfbf1,#99f6e4)!important;color:#115e59!important}
html.tema-claro .pagina button.alerta{background:linear-gradient(180deg,#fef3c7,#fde68a)!important;color:#92400e!important}
html.tema-claro .pagina button.perigo{background:linear-gradient(180deg,#ffe4e6,#fecdd3)!important;color:#9f1239!important}
html.tema-claro .subabas button.on{background:linear-gradient(180deg,#e0f2fe,#bae6fd)!important;color:#075985!important}
html.tema-claro .modal-box{background:#ffffff!important}
html.tema-claro .toast{background:#ffffff!important;color:#0f172a!important}
html.tema-claro .x{background:none!important}
"""

if __name__ == '__main__':
    gera(['qg.css', 'tema-brain.css', 'shell-brain.css', 'abas-chrome.css', 'demo.css', 'tema-imperium.css'], 'body.din-claro', 'tema-claro.css', EXTRA_MOLDURA)
    gera(['imperium.css'], 'html.tema-claro', 'imperium-claro.css', EXTRA_PAGINAS, so_html=True)
