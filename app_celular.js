// 09/12/2026: celular com cara de aplicativo (barra inferior + menu em tela cheia)
(() => {
  const ITENS = [['mapa', '🧠', 'Cérebro'], ['dinheiro', '💰', 'Dinheiro'], ['dropshipping', '🛒', 'Loja'], ['marketing', '📣', 'Marketing'], ['monetizacao', '📈', 'Monetização'], ['empresa', '🏢', 'Empresa'], ['fabrica', '🏭', 'Fábrica'], ['areas', '❤️', 'Áreas da vida'], ['skills', '⚡', 'Skills'], ['edicao', '🎛️', 'Edição'], ['x1', '🤝', 'X1'], ['scripts', '📜', 'Scripts'], ['lab', '🧪', 'LAB']];
  const BAIXO = ['mapa', 'dinheiro', 'fabrica', 'x1'];
  const marcar = k => document.querySelectorAll('[data-m]').forEach(e => e.classList.toggle('on', e.dataset.m === k));
  const botao = ([k, ic, t]) => `<button type="button" data-m="${k}"><i>${ic}</i><span>${t}</span></button>`;
  document.body.insertAdjacentHTML('beforeend',
    `<nav id="mBarra">${BAIXO.map(k => botao(ITENS.find(x => x[0] === k))).join('')}<button type="button" id="mMenuBt"><i>☰</i><span>Menu</span></button></nav>` +
    `<div id="mMenu"><div class="mm-cab"><b>IMPERIUM OVERLORD</b><button type="button" id="mFechar" aria-label="Fechar">×</button></div>` +
    `<div class="mm-grade">${ITENS.map(botao).join('')}</div><button type="button" class="mm-carta">ℹ️ Sobre este cérebro</button></div>`);
  const menu = document.getElementById('mMenu');
  const fechar = () => menu.classList.remove('on');
  const ir = k => { const b = document.querySelector(`nav button[data-aba="${k}"]`); if (b) b.click(); marcar(k); fechar(); scrollTo(0, 0); };
  document.querySelectorAll('#mBarra [data-m], #mMenu [data-m]').forEach(b => { b.onclick = () => ir(b.dataset.m); });
  document.getElementById('mMenuBt').onclick = () => menu.classList.add('on');
  document.getElementById('mFechar').onclick = fechar;
  menu.querySelector('.mm-carta').onclick = () => { fechar(); const c = document.getElementById('carta'); if (c) c.classList.remove('saindo', 'fora'); };
  marcar((location.hash || '#mapa').slice(1));
})();
