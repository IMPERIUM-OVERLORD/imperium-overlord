/* 20/12/2026 · 📚 O MESTRE: o saber dos manuais oficiais (imperium-saber.js) dentro de cada aba.
   Mostra as regras e a jurisprudência do TCU da fase em que a aba trabalha, com busca em tudo e link para a página do manual.
   O saber só é carregado ao abrir o painel (385 KB), para não pesar nas abas. */
(() => {
  // a aba vem do endereço (pg-x.html) ou, no pacote do AI Studio (blob:), do #view-x da própria página
  let aba = (location.pathname.match(/pg-([a-z]+)\.html/) || [])[1];
  if (window.__mestre) return;
  window.__mestre = true;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NOME = { edital: 'Edital', search: 'Search', prospeccao: 'Prospecção', editais: 'Editais', fornecedores: 'Fornecedores', propostas: 'Propostas', readequada: 'Prop. Readequada',
    exequibilidade: 'Exequibilidade', documentos: 'Documentos', garimpo: 'Garimpo', comercial: 'Comercial', contratos: 'Contratos', financeiro: 'Financeiro', empresa: 'Empresa' };

  const css = document.createElement('style');
  css.textContent = `
  #mestre-bt{position:fixed;left:16px;bottom:16px;z-index:45;background:var(--bg2,#061224);color:var(--cy,#38bdf8);border:1px solid var(--bordahi,rgba(56,189,248,.48));border-radius:999px;padding:8px 14px;font-weight:600;font-size:13px;font-family:inherit;line-height:1;cursor:pointer;box-shadow:0 4px 18px rgba(0,0,0,.35)}
  #mestre-bt:hover,#mestre-bt:focus-visible{background:var(--cy,#38bdf8);color:var(--bg,#02060d);outline:none}
  #mestre{position:fixed;inset:0;z-index:65;display:none}
  #mestre.on{display:block}
  #mestre .fundo{position:absolute;inset:0;background:rgba(1,4,9,.55)}
  #mestre aside{position:absolute;left:0;top:0;bottom:0;width:min(560px,100vw);background:var(--bg,#02060d);border-right:1px solid var(--bordahi,rgba(56,189,248,.48));display:flex;flex-direction:column;box-shadow:8px 0 40px rgba(0,0,0,.5)}
  #mestre header{padding:16px 18px 10px;border-bottom:1px solid var(--borda,rgba(56,189,248,.16))}
  #mestre header b{color:var(--cy,#38bdf8);letter-spacing:.08em}
  #mestre header small{display:block;color:var(--dim,#769bb0);margin-top:4px;font-size:12px}
  #mestre header input{width:100%;margin-top:10px;padding:9px 11px;background:var(--bg2,#061224);color:var(--fg,#dcf2fc);border:1px solid var(--borda,rgba(56,189,248,.16));border-radius:8px;font:inherit}
  #mestre .x{position:absolute;right:14px;top:12px;background:none;border:0;color:var(--dim,#769bb0);font-size:20px;cursor:pointer}
  #mestre .corpo{overflow:auto;padding:8px 18px 30px;flex:1}
  #mestre h3{color:var(--teal,#2dd4bf);font-size:13px;letter-spacing:.06em;margin:18px 0 6px;text-transform:uppercase}
  #mestre .r{padding:9px 0;border-bottom:1px solid var(--borda,rgba(56,189,248,.16));font-size:13.5px;line-height:1.45;color:var(--fg,#dcf2fc)}
  #mestre .r b{display:block;margin-bottom:2px}
  #mestre .f{display:block;color:var(--dim,#769bb0);font-size:11.5px;margin-top:3px}
  #mestre .f a{color:var(--cy,#38bdf8)}
  #mestre details{margin:6px 0 4px}
  #mestre summary{cursor:pointer;color:var(--am,#fbbf24);font-size:12.5px}
  #mestre .j{font-size:12.5px;color:var(--fg,#dcf2fc);opacity:.92}
  #mestre .vazio{color:var(--dim,#769bb0);padding:20px 0}
  #mestre mark{background:rgba(251,191,36,.3);color:inherit}`;
  document.head.appendChild(css);

  const bt = document.createElement('button');
  bt.id = 'mestre-bt'; bt.type = 'button'; bt.textContent = '📚 Mestre'; bt.title = 'O que os manuais oficiais (TCU, SEGES, TRT2) dizem sobre esta fase';
  const box = document.createElement('div');
  box.id = 'mestre'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'O Mestre: saber dos manuais');
  box.innerHTML = `<div class="fundo"></div><aside><header><b>📚 O MESTRE</b><button type="button" class="x" aria-label="Fechar">✕</button>
    <small id="mestre-sub">carregando o saber dos manuais…</small><input id="mestre-q" type="search" placeholder="Buscar em todos os manuais: diligência, ME/EPP, recurso, 1211…" autocomplete="off"></header>
    <div class="corpo" id="mestre-corpo"></div></aside>`;
  const montar = () => {
    aba = aba || ((document.querySelector('[id^="view-"]') || {}).id || '').slice(5);
    if (!aba) return;
    box.querySelector('header b').textContent = '📚 O MESTRE · ' + (NOME[aba] || aba).toUpperCase();
    document.body.appendChild(bt); document.body.appendChild(box);
  };
  if (document.body) montar(); else addEventListener('DOMContentLoaded', montar);

  let S = null, voltar = null;
  const carregar = () => new Promise((ok, falha) => {
    if (window.IMP_SABER) return ok(window.IMP_SABER);
    const s = document.createElement('script'); s.src = 'imperium-saber.js?v=3';
    s.onload = () => ok(window.IMP_SABER); s.onerror = () => falha(new Error('imperium-saber.js não carregou')); document.head.appendChild(s);
  });
  // página do PDF: TCU impresso + 11, TRT2 impresso + 1; SENADO impresso + 4; SEGES e ENAP já citam a página do PDF (conferido com pdftotext 20/12)
  const link = (f, p) => { const F = S.fontes[f]; if (!F || !F.url || F.pendente) return ''; return ` · <a href="${esc(F.url)}#page=${p + ({ tcu: 11, trt2: 1, senado: 4 }[f] || 0)}" target="_blank" rel="noopener">abrir p. ${p}</a>`; };
  const marca = (txt, q) => { const t = esc(txt); if (!q) return t; const rx = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); return t.replace(rx, '<mark>$1</mark>'); };
  const regraHtml = (r, q) => `<div class="r"><b>${marca(r.t, q)}</b>${marca(r.d, q)}<span class="f">${esc(S.fontes[r.f].sigla)}, p. ${r.p}${r.lei ? ' · ' + esc(r.lei) : ''}${link(r.f, r.p)}</span></div>`;
  const jurHtml = (j, q) => `<div class="r j"><b>Acórdão ${esc(j.ac)} · ${esc(j.col)}</b>${marca(j.txt, q)}<span class="f">TCU, p. ${j.p} · ${esc(j.sec)}${link('tcu', j.p)}</span></div>`;

  function desenhar() {
    const q = document.getElementById('mestre-q').value.trim(), corpo = document.getElementById('mestre-corpo');
    const qn = q.toLowerCase();
    const temas = q ? S.temas : S.temas.filter(t => t.abas.includes(aba));
    const lista = temas.length ? temas : S.temas;
    let html = '', n = 0;
    for (const t of lista) {
      const regs = q ? t.regras.filter(r => (r.t + ' ' + r.d + ' ' + r.lei).toLowerCase().includes(qn)) : t.regras;
      const jur = q ? t.juris.filter(j => (j.ac + ' ' + j.txt).toLowerCase().includes(qn)) : t.juris;
      if (q && !regs.length && !jur.length) continue;
      n += regs.length + jur.length;
      html += `<h3>${esc(t.titulo)}</h3>${regs.map(r => regraHtml(r, q)).join('')}`;
      if (jur.length) html += `<details ${q ? 'open' : ''}><summary>⚖ ${jur.length} acórdão(s) do TCU sobre o tema</summary>${jur.slice(0, q ? 60 : 200).map(j => jurHtml(j, q)).join('')}</details>`;
    }
    corpo.innerHTML = html || `<div class="vazio">Nada encontrado para “${esc(q)}”.</div>`;
    const fontes = Object.values(S.fontes).filter(f => !f.pendente).map(f => f.sigla).join(', ');
    document.getElementById('mestre-sub').textContent = q ? `${n} resultado(s) em todos os manuais` : `Fase desta aba · fontes: ${fontes} · busque para ver tudo`;
  }
  function abrir() {
    voltar = document.activeElement; box.classList.add('on');
    const inp = document.getElementById('mestre-q'); inp.focus();
    carregar().then(s => { S = s; desenhar(); }).catch(e => { document.getElementById('mestre-sub').textContent = 'Erro: ' + e.message; });
  }
  function fechar() { box.classList.remove('on'); if (voltar && voltar.focus) voltar.focus(); }
  bt.addEventListener('click', abrir);
  box.addEventListener('click', e => { if (e.target.classList.contains('fundo') || e.target.classList.contains('x')) fechar(); });
  box.addEventListener('input', e => { if (e.target.id === 'mestre-q' && S) desenhar(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('on')) { e.stopPropagation(); fechar(); } }, true);
})();
