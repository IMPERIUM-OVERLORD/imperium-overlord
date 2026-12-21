// 09/12/2026: tour rápido depois da carta: aponta para as abas, OK avança, "Pular tudo" libera o cérebro
(() => {
  const PASSOS = [
    { alvo: 'nav.abas', t: 'Estas são as abas', p: 'Cada aba é uma parte do negócio que o Cérebro cuida. Clique em qualquer uma para ver por dentro.' },
    { alvo: 'nav button[data-aba="mapa"]', t: 'Cérebro', p: 'O mapa 3D vivo: cada ponto é uma memória, regra ou ferramenta. Clique num neurônio e veja as ligações acenderem.' },
    { alvo: 'nav button[data-aba="dinheiro"]', t: 'Dinheiro', p: 'Como o trabalho vira venda: da ideia ao anúncio rodando, com os números na frente.' },
    { alvo: 'nav button[data-aba="fabrica"]', t: 'Fábrica', p: 'Vídeos prontos esperando você. Aprovou, já fica agendado no YouTube.' },
    { alvo: 'nav button[data-aba="x1"]', t: 'X1', p: 'Para aquele cliente difícil de fechar. Cole o que ele disse e receba a resposta pronta. 5 testes grátis.' },
    { alvo: 'nav button[data-aba="skills"]', t: 'Skills', p: 'O cofre: as habilidades que fazem o Cérebro trabalhar sozinho.' },
    { alvo: '.omni', t: 'Barra de endereço', p: 'Digite o nome de uma aba aqui para ir direto até ela.' },
  ];
  const css = `#tourV{position:fixed;inset:0;z-index:9998;pointer-events:auto}
#tourF{position:fixed;z-index:9999;border-radius:14px;box-shadow:0 0 0 9999px rgba(2,6,14,.72),0 0 0 2px #38bdf8,0 0 28px rgba(56,189,248,.6);transition:all .45s cubic-bezier(.22,1,.36,1);pointer-events:none}
#tourC{position:fixed;z-index:10000;width:min(380px,90vw);padding:22px 22px 18px;border-radius:18px;background:linear-gradient(160deg,#0c1f3f,#050b18);box-shadow:inset 0 0 0 1px rgba(96,165,250,.35),0 20px 60px rgba(0,0,0,.6);color:#e2e8f0;font-family:Montserrat,sans-serif;transition:top .45s cubic-bezier(.22,1,.36,1),left .45s cubic-bezier(.22,1,.36,1),opacity .3s;opacity:0}
#tourC.on{opacity:1}
#tourC .tn{font:800 11px Montserrat,sans-serif;letter-spacing:.2em;color:#38bdf8}
#tourC h4{margin:6px 0 8px;font:800 22px Montserrat,sans-serif;color:#fff}
#tourC p{margin:0 0 16px;font-size:16px;line-height:1.5;color:#cbd5e1}
#tourC .tb{display:flex;justify-content:space-between;align-items:center;gap:10px}
#tourC button{border:0;border-radius:10px;cursor:pointer;font:800 14px Montserrat,sans-serif}
#tourC .tok{padding:11px 26px;background:linear-gradient(90deg,#0ea5e9,#2dd4bf);color:#031018}
#tourC .tpula{padding:11px 4px;background:none;color:#94a3b8;text-decoration:underline}
@media (pointer:coarse){#tourC{width:640px;padding:34px 34px 28px;border-radius:26px}#tourC .tn{font-size:18px}#tourC h4{font-size:38px}#tourC p{font-size:28px}#tourC button{font-size:26px}#tourC .tok{padding:18px 44px}}
#tourC .tseta{position:absolute;top:-9px;width:18px;height:18px;background:#0c1f3f;transform:rotate(45deg);box-shadow:-1px -1px 0 rgba(96,165,250,.35)}`;
  let i = 0, el = {};
  const fim = () => { ['tourV', 'tourF', 'tourC'].forEach(id => document.getElementById(id)?.remove()); removeEventListener('resize', mostrar); };
  function mostrar() {
    const s = PASSOS[i], a = document.querySelector(s.alvo);
    if (!a || !a.getBoundingClientRect().width) { i++; return i < PASSOS.length ? mostrar() : fim(); }
    const r = a.getBoundingClientRect(), pad = 6;
    Object.assign(el.f.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
    el.c.querySelector('.tn').textContent = `PASSO ${i + 1} DE ${PASSOS.length}`;
    el.c.querySelector('h4').textContent = s.t;
    el.c.querySelector('p').textContent = s.p;
    el.c.querySelector('.tok').textContent = i === PASSOS.length - 1 ? 'Começar' : 'OK';
    const W = el.c.offsetWidth, x = Math.max(12, Math.min(innerWidth - W - 12, r.left + r.width / 2 - W / 2));
    el.c.style.left = x + 'px'; el.c.style.top = r.bottom + 18 + 'px';
    el.c.querySelector('.tseta').style.left = Math.max(16, Math.min(W - 34, r.left + r.width / 2 - x - 9)) + 'px';
    el.c.classList.add('on');
  }
  function iniciar() {
    document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
    document.body.insertAdjacentHTML('beforeend', `<div id="tourV"></div><div id="tourF"></div><div id="tourC"><i class="tseta"></i><div class="tn"></div><h4></h4><p></p><div class="tb"><button type="button" class="tpula">Pular tudo</button><button type="button" class="tok">OK</button></div></div>`);
    el = { f: document.getElementById('tourF'), c: document.getElementById('tourC') };
    el.c.querySelector('.tok').onclick = () => { i++; i < PASSOS.length ? mostrar() : fim(); };
    el.c.querySelector('.tpula').onclick = fim;
    addEventListener('keydown', function esc(e) { if (e.key === 'Escape' && document.getElementById('tourC')) { fim(); removeEventListener('keydown', esc); } });
    addEventListener('resize', mostrar);
    setTimeout(mostrar, 60);
  }
  const ligar = () => {
    const carta = document.getElementById('carta');
    if (!carta) return setTimeout(ligar, 100);
    if (carta.classList.contains('fora')) return setTimeout(iniciar, 250);
    new MutationObserver((m, o) => { if (carta.classList.contains('fora')) { o.disconnect(); setTimeout(iniciar, 250); } }).observe(carta, { attributes: true, attributeFilter: ['class'] });
  };
  ligar();
})();
