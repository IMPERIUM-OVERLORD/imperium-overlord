// 19/12/2026: chave sol/lua do IMPERIUM, igual à do BRAINSTORM (qg.js aplicarTema, 14–15/12).
// Escolha em localStorage 'imperiumTema'. Moldura = body.din-claro; páginas das abas leem a mesma chave sozinhas (evento storage).
(() => {
  const bt = document.getElementById('temaBtn');
  const aplicar = () => {
    const claro = localStorage.getItem('imperiumTema') === 'claro';
    document.body.classList.toggle('din-claro', claro);
    if (bt) bt.classList.toggle('claro', claro);
    document.querySelectorAll('iframe').forEach(f => {   // mesma origem: a página já aberta troca na hora
      try { const h = f.contentDocument.documentElement; if (!/mapa\.html/.test(f.src)) { h.classList.toggle('tema-claro', claro); h.classList.toggle('tema-escuro', !claro); } } catch (e) {}
    });
  };
  bt?.addEventListener('click', e => { e.preventDefault(); localStorage.setItem('imperiumTema', document.body.classList.contains('din-claro') ? 'escuro' : 'claro'); aplicar(); });
  aplicar();
})();
