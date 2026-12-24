// Barra de abas estilo Chrome do QG (06/12/2026). Roda depois do qg.js: só desenha ícones,
// barra de endereço (troca de aba digitando), voltar/avançar/recarregar e atalhos Ctrl+1..9 / Ctrl+L.
(() => {
  const $ = s => document.querySelector(s);
  // a = cor, b = brilho, d = sombra, c = escuro. Grade 8x8.
  const ABAS = {
    mapa:         ['Arquiteto', '#ff4444', '<circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="18.5" r="2.4"/><circle cx="19" cy="18.5" r="2.4"/><path d="M12 7.4v4.1m0 0-5.3 5.3m5.3-5.3 5.3 5.3"/>'],
    edital:       ['Inserir Edital', '#ff4444', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>'],   // 21/12: aba nova
    dinheiro:     ['Editais', '#ff4444', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h1.5"/>'],
    dropshipping: ['Propostas', '#ff4444', '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M9 12.5l2.2 2.2L15.5 10"/>'],
    marketing:    ['Contratos', '#ff4444', '<path d="M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M13 3v5h5v2.5M8.5 9h2M8.5 13h4"/><path d="m13.5 21 6.3-6.3a1.6 1.6 0 0 0-2.3-2.3L11.3 18.7V21z"/>'],
    autonomia:    ['Empresa', '#ff4444', '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9.5 21v-4h5v4M8 7.5h2m4 0h2M8 11.5h2m4 0h2"/>'],
    fornecedores: ['Fornecedores', '#ff4444', '<path d="M2.5 6.5h11v9.5h-11zM13.5 9.5h4l3 3v3.5h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'],
    documentos:   ['Documentos', '#ff4444', '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
    comercial:    ['Comercial', '#ff4444', '<path d="M3.5 4.5h17l-6.5 7.5v5.5l-4 2v-7.5z"/>'],
    financeiro:   ['Financeiro', '#ff4444', '<rect x="3" y="6.5" width="18" height="13.5" rx="2"/><path d="M3 10.5h18M15.5 15h2.5M7 6.5V4.5h10v2"/>'],
    search:       ['Search', '#ff4444', '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'],
    garimpo:      ['Garimpo', '#ff4444', '<path d="M14 4l6 6-9 9-6-6z"/><path d="M3 21l6-6"/>'],
    readequada:   ['Prop. Readequada', '#ff4444', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 14l2 2 4-4"/>'],
    exequibilidade:['Exequibilidade', '#ff4444', '<path d="M4 19h16M7 15v-4m5 4V7m5 8v-6"/>'],
    prospeccao:   ['Prospecção', '#ff4444', '<path d="M3.5 10.5v3a1 1 0 0 0 1 1H7l6 4V5.5l-6 4H4.5a1 1 0 0 0-1 1z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>'],   // 20/12: aba nova
    monetizacao:  ['Monetização', '#ff4444', '.......b|......bb|.....a.b|a...a...|.a.a....|..a.....|........|aaaaaaaa'],
    empresa:      ['Empresa', '#ff4444', '.aaaaaa.|.abaaba.|.aaaaaa.|.abaaba.|.aaaaaa.|.abaaba.|.aa..aa.|aaaaaaaa'],
    fabrica:      ['Fábrica', '#ff4444', '...aa...|.a.aa.a.|..aaaa..|aaa..aaa|aaa..aaa|..aaaa..|.a.aa.a.|...aa...'],
    areas:        ['Áreas da vida', '#ff4444', '........|.aa..aa.|abaaaaaa|aaaaaaaa|.aaaaaa.|..aaaa..|...aa...|........'],
    skills:       ['Skills', '#ff4444', '....aaa.|...aaa..|..aab...|.aaaaaa.|...baa..|..aaa...|.aa.....|a.......'],
    edicao:       ['Edição', '#ff4444', 'abaaaaba|aaaaaaaa|ad....da|aa....aa|ad....da|aa....aa|aaaaaaaa|abaaaaba'],
    x1:           ['X1', '#ff4444', 'aaaaa...|abbba...|aaaaa...|.a.ddddd|...dbbbd|...ddddd|......d.|........'],
    scripts:      ['Scripts', '#ff4444', 'aaaaaaaa|a......a|a.b....a|a..b...a|a.b.bb.a|a......a|aaaaaaaa|........'],
    lab:          ['LAB', '#ff4444', '..aaaa..|...aa...|...aa...|..a..a..|.a....a.|abbbbbba|abbbbbba|.aaaaaa.'],
    avatares:     ['Avatares', '#ff4444', '.aaaaaa.|aaaaaaaa|aacaacaa|aaaaaaaa|aaaaaaaa|aaccccaa|.aaaaaa.|..a..a..'],
    vozes:        ['Vozes', '#ff4444', '...a....|...a.a..|.a.a.a..|.a.aaa.a|aaaaaaaa|.a.aaa.a|.a.a.a..|...a....'],
    paperclip:    ['Paperclip', '#ff4444', '..aaaa..|.a....a.|.a.aa.a.|.a.a..a.|.a.a..a.|.a.a..a.|.a....a.|..aaaa..'],
    n8n:          ['n8n', '#ff4444', 'aa....aa|aa....aa|..a..a..|...bb...|...aa...|...aa...|..aaaa..|..aaaa..'],
    escritorio3d: ['Escritório 3D', '#ff4444', '...bb...|.bbbbbb.|aabbbbdd|aaabbddd|aaaadddd|aaaadddd|.aaaddd.|...ad...'],
    cyberdeck:    ['Cyberdeck', '#ff4444', '.aaaaaa.|.a....a.|.a.b..a.|.a....a.|.aaaaaa.|........|aaaaaaaa|abababab'],
  };
  // 19/12/2026: nome que aparece no endereço (a chave interna ficou do exemplo)
  const URL_ = { autonomia: 'empresa', mapa: 'arquiteto', dinheiro: 'editais', dropshipping: 'propostas', marketing: 'contratos', garimpo: 'garimpo', readequada: 'proposta-readequada', exequibilidade: 'exequibilidade' };
  const slug = k => URL_[k] || k;
  const FIXAS = ['vozes', 'paperclip', 'n8n', 'escritorio3d', 'cyberdeck'];

  const svg = (cor, grade) => {
    // 19/12/2026 (Thiago: "ícones muito gamer, quero profissional"): aba com desenho de traço fino (SVG 24x24); pixel 8x8 só nas que sobraram do exemplo
    if (grade.includes('<')) return `<svg class="ico linha" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${grade}</svg>`;
    let r = '';
    grade.split('|').forEach((lin, y) => [...lin].forEach((ch, x) => {
      const f = { a: cor, b: '#ff4444', d: cor, c: '#ff4444' }[ch];
      if (f) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${f}"${ch === 'd' ? ' opacity=".5"' : ch === 'b' ? ' opacity=".85"' : ''}/>`;
    }));
    return `<svg class="ico" viewBox="0 0 8 8" shape-rendering="crispEdges">${r}</svg>`;
  };

  const nav = $('nav.abas');
  const chave = el => el.dataset.aba || (el.id === 'abrirCyberdeck' ? 'cyberdeck' : el.href?.includes(':5173') ? 'escritorio3d' : '');
  const botoes = [...nav.querySelectorAll('button,a')];
  botoes.forEach(el => {
    const k = chave(el), d = ABAS[k]; if (!d) return;
    el.dataset.k = k;
    el.style.setProperty('--c', d[1]);
    [...el.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); });
    el.insertAdjacentHTML('afterbegin', svg(d[1], d[2]) + `<span class="rot">${d[0]}</span><span class="brilho"></span>`);
    if (FIXAS.includes(k)) el.classList.add('fixa');
    el.removeAttribute('title');
  });

  // dica ao passar o mouse (nome + atalho)
  const dica = document.createElement('div'); dica.className = 'dica-aba'; document.body.append(dica);
  const internas = botoes.filter(b => b.dataset.aba && !b.hidden);
  botoes.forEach(el => {
    el.addEventListener('mouseenter', () => {
      const i = internas.indexOf(el), d = ABAS[el.dataset.k]; if (!d) return;
      const sub = el.dataset.aba ? `brain://licitacao/${slug(el.dataset.aba)}${i > -1 && i < 9 ? '  ·  Ctrl+' + (i + 1) : ''}` : 'abre fora do QG ↗';
      dica.innerHTML = `${d[0]}<small>${sub}</small>`;
      const r = el.getBoundingClientRect();
      dica.style.left = Math.min(r.left, innerWidth - 240) + 'px'; dica.style.top = (r.bottom + 54) + 'px';
      clearTimeout(dica.t); dica.t = setTimeout(() => dica.classList.add('on'), 350);
    });
    el.addEventListener('mouseleave', () => { clearTimeout(dica.t); dica.classList.remove('on'); });
  });

  // barra de endereço
  const omni = $('.omni'), inp = omni.querySelector('input'), end = omni.querySelector('.end'),
        selo = omni.querySelector('.selo'), oIco = omni.querySelector('.o-ico'), sug = omni.querySelector('.sugest');
  const ativa = () => nav.querySelector('button.on');
  function pintar() {
    const b = ativa(); if (!b) return; const d0 = ABAS[b.dataset.k]; if (!d0) return; const d = b.dataset.rotulo ? [b.dataset.rotulo, d0[1], d0[2]] : d0;   // 21/12: aba de edital inserido usa o próprio nome
    document.documentElement.style.setProperty('--c-ativa', d[1]);
    end.innerHTML = `brain://licitacao/<b>${slug(b.dataset.aba)}</b>`;
    selo.textContent = d[0].toUpperCase();
    oIco.innerHTML = svg(d[1], d[2]);
    document.title = `${d[0]} · IMPERIUM OVERLORD`;
  }
  new MutationObserver(pintar).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] });
  pintar();

  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  let lista = [], sel = 0;
  function sugerir() {
    const q = norm(inp.value.trim().replace(/^brain:\/\/licitacao\/?/, ''));
    lista = botoes.filter(el => !el.hidden && ABAS[el.dataset.k] && (!q || norm(ABAS[el.dataset.k][0]).includes(q) || slug(el.dataset.aba || '').includes(q)));
    sel = 0;
    sug.innerHTML = lista.map((el, i) => { const d = ABAS[el.dataset.k]; return `<div data-i="${i}" class="${i ? '' : 'sel'}">${svg(d[1], d[2])}${d[0]}<small>${el.dataset.aba ? 'brain://licitacao/' + slug(el.dataset.aba) : 'abre fora ↗'}</small></div>`; }).join('');
    sug.classList.toggle('on', lista.length > 0);
  }
  const ir = el => { inp.value = ''; inp.blur(); el?.click(); };
  inp.addEventListener('focus', sugerir);
  inp.addEventListener('input', sugerir);
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + lista.length) % lista.length;
      sug.querySelectorAll('div').forEach((d, i) => d.classList.toggle('sel', i === sel));
    } else if (e.key === 'Enter') ir(lista[sel]);
    else if (e.key === 'Escape') { inp.value = ''; inp.blur(); }
  });
  sug.addEventListener('mousedown', e => { const d = e.target.closest('[data-i]'); if (d) { e.preventDefault(); ir(lista[+d.dataset.i]); } });

  // voltar / avançar / recarregar
  $('#btVoltar').onclick = () => history.back();
  $('#btAvancar').onclick = () => history.forward();
  $('#btRecarregar').onclick = e => {
    const bt = e.currentTarget; bt.classList.remove('gira'); void bt.offsetWidth; bt.classList.add('gira');
    const fr = document.querySelector('.aba.on iframe');
    if (fr && fr.src && fr.src !== 'about:blank') { const s = fr.src; fr.src = 'about:blank'; setTimeout(() => fr.src = s, 30); }
    else location.reload();
  };
  addEventListener('hashchange', () => {
    const b = nav.querySelector(`button[data-aba="${location.hash.slice(1)}"]`);
    if (b && !b.classList.contains('on')) b.click();
  });

  // atalhos do Chrome: Ctrl+1..9 (aba), Ctrl+L (endereço)
  addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    if (/^[1-9]$/.test(e.key)) { const b = internas[+e.key - 1]; if (b) { e.preventDefault(); b.click(); } }
    else if (e.key.toLowerCase() === 'l') { e.preventDefault(); inp.focus(); }
  });
})();
