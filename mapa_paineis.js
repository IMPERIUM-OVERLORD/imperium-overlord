// 09/12/2026: as abas da gaveta (Capacidades, Neurociência...) ficam recolhidas dentro de FILTROS NEURAIS; expande quando precisar
(() => {
  const ok = () => {
    const abas = document.querySelector('#gaveta .abas'), sc = document.querySelector('#filtros .f-scroll');
    if (!abas || !sc) return setTimeout(ok, 200);
    const d = document.createElement('details');
    d.id = 'fPaineis';
    d.innerHTML = '<summary>PAINÉIS DO CÉREBRO <i>▸</i></summary><div class="fp-lista"></div>';
    const lista = d.querySelector('.fp-lista');
    abas.querySelectorAll('button[data-aba]').forEach(b => lista.appendChild(b));
    sc.prepend(d);
  };
  ok();
})();
// 09/12/2026: ao iniciar, o cérebro fica sozinho no centro da tela (a gaveta começa fechada) e gira devagar
(() => {
  const t0 = Date.now();
  const fechar = () => {
    const g = document.getElementById('gaveta');
    if (g && g.classList.contains('aberta')) { document.getElementById('gFechar').click(); setTimeout(() => window.caberCerebro && window.caberCerebro(), 400); return; }
    if (Date.now() - t0 < 6000) setTimeout(fechar, 150);
  };
  fechar();
  setTimeout(() => window.caberCerebro && window.caberCerebro(), 2500);
})();
