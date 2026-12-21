import re, json, sys
lay=open('manuais-txt/m1.txt',encoding='utf-8',errors='replace').read().split('\f')
raw=open('manuais-txt/m1r.txt',encoding='utf-8',errors='replace').read().split('\f')
OFF=10  # página impressa = índice do PDF - 10
toc=[]
for l in '\n'.join(lay[5:10]).split('\n'):
    m=re.match(r'\s*(\d+(?:\.\d+)*)\.?\s+(.+?)\s*\.{3,}\s*(\d+)\s*$',l)
    if m: toc.append((int(m.group(3)),m.group(1),re.sub(r'\s+',' ',m.group(2)).strip()))
toc.sort()
def secao(p):
    s=None
    for pg,n,t in toc:
        if pg<=p: s=(n,t)
        else: break
    return s
UTIL=('3.4','3.5','3.6','4.3.9','4.5','5.','6.')
out=[]
for i,txt in enumerate(raw):
    p=i-OFF
    if p<1: continue
    sec=secao(p)
    if not sec or not sec[0].startswith(UTIL): continue
    # blocos de quadro: "Acórdão N/AAAA" + "TCU-Colegiado" até o próximo acórdão / fim do quadro
    partes=re.split(r'\n(Acórdão\s+[\d.]+/\d{4}\s*-?\s*TCU\s*-?\s*[^\n]*(?:\n(?:Câmara|Plenário))?)\n', '\n'+txt)
    for k in range(1,len(partes)-1,2):
        cab=re.sub(r'\s+',' ',partes[k]); corpo=partes[k+1]
        corpo=re.split(r'\n(?:Pesquisa de\s*\n?Jurisprudência|Fonte:|Quadro \d+|\d+\.\d+(?:\.\d+)*\.\s+[A-ZÁÉÍÓÚ])',corpo)[0]
        corpo=re.sub(r'\s+',' ',corpo).strip()
        m=re.match(r'Acórdão\s+([\d.]+/\d{4})\s*-?\s*TCU\s*-?\s*(.*)',cab)
        if not m or len(corpo)<60: continue
        col=m.group(2).replace('Primeira Câmara','1ª Câmara').replace('Segunda Câmara','2ª Câmara').strip(' -')
        out.append({'ac':m.group(1),'col':col,'sec':sec[0],'secT':sec[1],'p':p,'txt':corpo})
# tira repetidos (mesmo acórdão e começo de texto)
vist=set(); ded=[]
for o in out:
    k=(o['ac'],o['txt'][:80])
    if k in vist: continue
    vist.add(k); ded.append(o)
json.dump(ded,open('saber/tcu_acordaos.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
from collections import Counter
c=Counter(o['sec'].split('.')[0]+'.'+o['sec'].split('.')[1] if '.' in o['sec'] else o['sec'] for o in ded)
print(len(out),'brutos ->',len(ded),'únicos'); print(sorted(c.items()))
