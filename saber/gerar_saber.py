#!/usr/bin/env python3
"""Gera imperium-saber.js (o MESTRE DOS MESTRES do OVERLORD) a partir de:
  saber/regras.py          regras curadas dos manuais (fonte + página + base legal)
  saber/tcu_acordaos.json  jurisprudência literal do manual do TCU (extraída por saber/extrai_tcu.py)
Uso: python3 -I saber/gerar_saber.py   (determinístico: rodar 2x = mesmo arquivo)"""
import json, re, sys
from pathlib import Path
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import regras as R

def tema_da_secao(sec):
    for pre, tema in R.SECAO_TEMA:          # o prefixo mais específico vem antes na lista
        if sec == pre or sec.startswith(pre + '.'):
            return tema
    return None

jur = json.loads((AQUI / 'tcu_acordaos.json').read_text(encoding='utf-8'))
temas = []
for tid, (titulo, regiao, abas) in R.TEMAS.items():
    regs = [{'t': t, 'd': d, 'f': f, 'p': p, 'lei': lei} for (t, d, f, p, lei) in R.REGRAS.get(tid, [])]
    js = []
    for o in jur:
        if tema_da_secao(o['sec']) != tid: continue
        txt = re.sub(r'\s+', ' ', o['txt']).strip()
        if len(txt) > 700: txt = txt[:700].rsplit(' ', 1)[0] + '…'
        js.append({'ac': o['ac'], 'col': o['col'], 'p': o['p'], 'sec': o['sec'] + ' ' + o['secT'], 'txt': txt})
    js.sort(key=lambda x: (x['p'], x['ac']))
    temas.append({'id': tid, 'titulo': titulo, 'regiao': regiao, 'abas': abas, 'regras': regs, 'juris': js})

saber = {'versao': 1, 'fontes': R.FONTES, 'temas': temas,
         'mandamentos': [{'t': t, 'tema': tm} for t, tm in R.MANDAMENTOS]}
n_reg = sum(len(t['regras']) for t in temas); n_jur = sum(len(t['juris']) for t in temas)

js = f"""/* MESTRE DOS MESTRES do OVERLORD (gerado por saber/gerar_saber.py, não editar à mão).
   {n_reg} regras curadas + {n_jur} acórdãos do TCU, de {len([f for f in R.FONTES.values() if not f.get('pendente')])} manuais oficiais.
   Cada item leva a fonte e a página. Alimenta os neurônios do mapa (window.SUBN + window.__saberMapa) e o painel 📚 das abas. */
window.IMP_SABER = {json.dumps(saber, ensure_ascii=False, separators=(',', ':'))};
(() => {{
  const S = window.IMP_SABER, F = S.fontes, SUB = (window.SUBN = window.SUBN || {{}});
  const fonte = r => `${{F[r.f].sigla}}, p. ${{r.p}}${{r.lei ? ' · ' + r.lei : ''}}`;
  SUB['mestre:overlord'] = [
    ...S.mandamentos.map(m => ({{ t: m.t, d: 'Mandamento do Mestre · tema: ' + S.temas.find(x => x.id === m.tema).titulo }})),
    ...Object.values(F).map(f => ({{ t: (f.pendente ? '⏳ ' : '📘 ') + f.sigla, d: f.titulo + (f.paginas ? ` · ${{f.paginas}} páginas` : '') + (f.aviso ? ' · ' + f.aviso : '') }}))
  ];
  for (const t of S.temas) {{
    SUB['mestre:' + t.id] = t.regras.map(r => ({{ t: r.t, d: `${{r.d}} (${{fonte(r)}})` }}));
    if (t.juris.length) SUB['juris:' + t.id] = t.juris.map(j => ({{ t: `Acórdão ${{j.ac}} · ${{j.col}}`, d: `${{j.txt}} (TCU, p. ${{j.p}} · ${{j.sec}})` }}));
  }}
  // nós do mapa: hub Mestre + 1 nó de regras e 1 de jurisprudência por tema, ligados à região do cérebro
  window.__saberMapa = agora => {{
    const e = [], r = [], no = (id, title, regiao, desc, tags, at) => e.push({{ id, title, type: 'Knowledge', domain: 'Mestre', regiao, status: 'ativo', source: 'saber',
      created_at: agora, updated_at: agora, description: desc, tags, metadata: {{ ativacao: at }} }});
    const liga = (a, b, peso) => r.push({{ id: `saber-${{a}}-${{b}}`, source_id: a, target_id: b, type: 'RELATED_TO', source: 'saber', peso, description: 'saber dos manuais', metadata: {{}} }});
    no('mestre:overlord', 'Mestre dos Mestres', 'talamo', `${{S.temas.reduce((a, t) => a + t.regras.length, 0)}} regras e ${{S.temas.reduce((a, t) => a + t.juris.length, 0)}} acórdãos de manuais oficiais`, ['mestre'], 9);
    liga('mestre:overlord', 'regiao:talamo', 6);
    for (const t of S.temas) {{
      no('mestre:' + t.id, '📚 ' + t.titulo, t.regiao, `${{t.regras.length}} regras · abas: ${{t.abas.join(', ')}}`, ['mestre', t.id], 7);
      liga('mestre:' + t.id, 'regiao:' + t.regiao, 5); liga('mestre:overlord', 'mestre:' + t.id, 3);
      if (t.juris.length) {{ no('juris:' + t.id, '⚖ Jurisprudência · ' + t.titulo, t.regiao, `${{t.juris.length}} acórdãos do TCU`, ['jurisprudência', t.id], 5); liga('juris:' + t.id, 'mestre:' + t.id, 4); }}
    }}
    return {{ e, r }};
  }};
}})();
"""
(AQUI.parent / 'imperium-saber.js').write_text(js, encoding='utf-8')
print(f'imperium-saber.js: {len(js)//1024} KB · {len(temas)} temas · {n_reg} regras · {n_jur} acórdãos')
for t in temas: print(f"  {t['id']:10} {t['regiao']:13} regras={len(t['regras']):2} acórdãos={len(t['juris'])}")
