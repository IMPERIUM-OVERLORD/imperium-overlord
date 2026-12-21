/* 09/12/2026: X1 do demo web. 5 testes grátis; respostas da biblioteca do método (sem servidor, sem chave). */
(() => {
  const MAX = 5, CH = 'x1-demo-testes';
  const usados = () => +(localStorage.getItem(CH) || 0);
  const R = (titulo, texto, porque) => ({ titulo, texto, porque });
  const BIB = [
    [/car[oa]|pre[cç]o|valor|dinheiro|or[cç]amento|desconto|barat/i, { temperatura: 'morno', potencial: 'alto', etapa: 'objeção', trava: 'preço', proximo_passo: 'Trocar a conversa de preço por custo de ficar como está.' },
      'Quem diz "tá caro" quase nunca está falando do número. Está dizendo que ainda não viu valor suficiente. Não baixe o preço: aumente a clareza do ganho.',
      [R('Resposta 1 · custo de não fazer', 'Entendo, é um valor que pesa. ‖ Me diz uma coisa: quanto te custa, por mês, continuar do jeito que está hoje?', 'Ancora no prejuízo atual, que é maior que o preço.'),
       R('Resposta 2 · dividir o ganho', 'Faz sentido olhar com cuidado. ‖ Se isso te trouxer só um cliente a mais, já se pagou. Quer que eu te mostre a conta?', 'Transforma preço em investimento com retorno visível.')]],
    [/pensar|depois|mais (pra|para) frente|semana que vem|ver com calma|analisar|n[aã]o sei/i, { temperatura: 'morno', potencial: 'alto', etapa: 'objeção', trava: 'adiamento', proximo_passo: 'Trazer o custo de esperar e fechar com um passo pequeno hoje.' },
      'Quem diz "vou pensar" quase sempre está pesando o risco, não o preço. O cérebro dá mais peso ao que pode perder do que ao que pode ganhar.',
      [R('Resposta 1 · custo de esperar', 'Faz sentido pensar com calma. ‖ Só um ponto: o que muda para você se começar hoje, e o que fica parado a cada semana sem decidir?', 'Desconto temporal: deixa o ganho de agora concreto.'),
       R('Resposta 2 · passo pequeno', 'Tranquilo. ‖ Para te ajudar a decidir, que tal um primeiro passo pequeno ainda hoje, sem compromisso com o resto?', 'Reduz o risco percebido (aversão à perda).')]],
    [/esposa|marido|s[oó]cio|m[aã]e|pai|fam[ií]lia|falar com|consultar/i, { temperatura: 'morno', potencial: 'médio', etapa: 'decisão', trava: 'outro decisor', proximo_passo: 'Levar o decisor para a conversa em vez de deixar o cliente explicar sozinho.' },
      'Quando outra pessoa decide junto, o cliente vira seu vendedor, e ele não sabe vender o que você vende. Ofereça ajuda para essa conversa.',
      [R('Resposta 1 · trazer o decisor', 'Claro, decisão assim é bom tomar junto. ‖ Quer que eu explique em 5 minutos para vocês dois? Assim ninguém fica com dúvida.', 'Tira do cliente o peso de convencer o outro.'),
       R('Resposta 2 · munição', 'Perfeito. ‖ Vou te mandar um resumo curto com o que muda na prática. Qual seria a principal dúvida dela?', 'Antecipa a objeção do decisor que você não vê.')]],
    [/ag[eê]ncia|j[aá] (tenho|uso|trabalho)|outro fornecedor|concorr/i, { temperatura: 'frio', potencial: 'médio', etapa: 'comparação', trava: 'já tem fornecedor', proximo_passo: 'Não atacar o atual; mostrar o que ele não está recebendo.' },
      'Quem já tem fornecedor não quer trocar, quer melhorar. Falar mal do concorrente fecha a porta; perguntar o que falta abre.',
      [R('Resposta 1 · o que falta', 'Que bom que já tem alguém. ‖ Se pudesse mudar uma coisa no resultado de hoje, o que seria?', 'Faz o próprio cliente apontar a lacuna.'),
       R('Resposta 2 · teste lado a lado', 'Sem problema nenhum. ‖ Que tal testar uma peça comigo junto com o que você já faz? Aí você compara pelo número.', 'Troca discussão por prova.')]],
    [/confian|golpe|garantia|funciona mesmo|medo|seguro|resultado|prova/i, { temperatura: 'morno', potencial: 'alto', etapa: 'confiança', trava: 'medo de errar', proximo_passo: 'Dar prova e diminuir o risco antes de pedir o sim.' },
      'Medo de errar trava mais venda que preço. Quem tem medo precisa de prova e de uma saída fácil, não de mais argumento.',
      [R('Resposta 1 · prova', 'É justo querer ter certeza. ‖ Posso te mostrar o resultado de um cliente parecido com você? É mais fácil ver do que eu falar.', 'Prova social reduz a incerteza.'),
       R('Resposta 2 · risco menor', 'Entendo total. ‖ Por isso a gente começa pequeno: você vê funcionando antes de ir para o resto.', 'Remove o risco de errar grande.')]],
    [/tempo|corrid|ocupad|agora n[aã]o d[aá]|sem cabe[cç]a/i, { temperatura: 'morno', potencial: 'médio', etapa: 'objeção', trava: 'falta de tempo', proximo_passo: 'Mostrar que a solução devolve tempo em vez de tomar.' },
      'Quem diz que não tem tempo está pensando no trabalho de começar. Mostre que o trabalho é seu, não dele.',
      [R('Resposta 1 · devolve tempo', 'Imagino a correria. ‖ É exatamente por isso: a ideia é tirar coisa da sua mão, não colocar mais.', 'Inverte a objeção em motivo.'),
       R('Resposta 2 · esforço mínimo', 'Tranquilo. ‖ Da sua parte são 10 minutos. O resto fica comigo. Fica bom amanhã?', 'Deixa o primeiro passo pequeno e com data.')]]
  ];
  const PADRAO = [{ temperatura: 'morno', potencial: 'alto', etapa: 'conversa', trava: 'indefinida', proximo_passo: 'Fazer uma pergunta que revele o que realmente trava.' },
    'Quando a objeção não aparece clara, não adivinhe: pergunte. A trava real quase nunca é a primeira coisa que o cliente fala.',
    [R('Resposta 1 · revelar a trava', 'Entendi. ‖ Me conta com sinceridade: o que ainda te deixa em dúvida para seguir?', 'Pergunta aberta traz a objeção real.'),
     R('Resposta 2 · resumir o ganho', 'Perfeito. ‖ Só para alinhar: o que você mais quer resolver com isso agora?', 'Volta o foco para o desejo dele.')]];

  const f0 = window.fetch;
  window.fetch = async (u, o = {}) => {
    if (String(u).split('?')[0] === '/api/x1' && (o.method || '').toUpperCase() === 'POST') {
      let texto = ''; try { texto = JSON.parse(o.body || '{}').texto || ''; } catch (e) {}
      const [leitura, conselho, respostas] = (BIB.find(([re]) => re.test(texto)) || [null, ...PADRAO]).slice(1);
      localStorage.setItem(CH, usados() + 1); placar();
      return new Response(JSON.stringify({ cliente: '', leitura, conselho, respostas }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    return f0(u, o);
  };

  const css = `#x1demo{margin:0 0 18px;padding:18px 20px;border-radius:14px;background:linear-gradient(90deg,rgba(251,191,36,.14),rgba(251,191,36,.03));box-shadow:inset 0 0 0 1px rgba(251,191,36,.4);font:500 16px/1.55 Montserrat,Inter,sans-serif;color:#fde68a}
#x1demo b{color:#fbbf24}#x1demo .n{display:inline-block;margin-left:6px;padding:3px 12px;border-radius:20px;background:#fbbf24;color:#1c1203;font-weight:900}
#x1demo .ex{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#x1demo .ex button{font:700 13px Montserrat,sans-serif;padding:7px 12px;border-radius:20px;border:0;cursor:pointer;background:rgba(251,191,36,.18);color:#fde68a}
#x1demo .ex button:hover{background:#fbbf24;color:#1c1203}
#x1trava{position:fixed;inset:0;z-index:99;display:none;place-items:center;padding:20px;background:radial-gradient(circle,rgba(120,70,0,.55),rgba(5,4,1,.94) 70%);backdrop-filter:blur(6px)}
#x1trava.on{display:grid}#x1trava>div{max-width:560px;text-align:center;padding:36px 32px;border-radius:22px;background:linear-gradient(160deg,#1c1203,#0a0701);box-shadow:0 0 0 1.5px #fbbf24,0 0 120px rgba(251,191,36,.4);font-family:Montserrat,sans-serif}
#x1trava small{letter-spacing:.24em;color:#fbbf24;font-weight:800}#x1trava h2{margin:10px 0;font-size:32px;color:#fde68a}#x1trava p{color:#f5e6c4;font-size:17px;line-height:1.6}
#x1trava span{display:inline-block;margin-top:12px;padding:14px 26px;border-radius:12px;background:linear-gradient(180deg,#fbbf24,#b45309);color:#1c1203;font-weight:900;letter-spacing:.08em}`;
  function placar() { const n = document.querySelector('#x1demo .n'); if (n) n.textContent = `${Math.max(0, MAX - usados())} de ${MAX}`; }
  function travar() { document.getElementById('x1trava').classList.add('on'); }
  document.addEventListener('DOMContentLoaded', () => {
    document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
    const sub = document.querySelector('main .sub');
    sub.insertAdjacentHTML('afterend', `<div id="x1demo"><b>Para aquele cliente difícil de fechar.</b> Cole a fala dele e veja a leitura do cliente e as 2 respostas que destravam a venda. Testes grátis restantes:<span class="n"></span>
      <div class="ex">${['achei caro, vou pensar', 'preciso falar com minha esposa', 'já tenho agência', 'será que funciona mesmo?', 'agora tô sem tempo'].map(x => `<button type="button">${x}</button>`).join('')}</div></div>`);
    document.body.insertAdjacentHTML('beforeend', `<div id="x1trava"><div><small>◆ ACESSO VIP ◆</small><h2>Seus 5 testes acabaram</h2><p>Você viu o X1 destravar o cliente difícil. Na versão VIP ele lê a conversa inteira, guarda a ficha de cada cliente e aprende com cada venda fechada.</p><span>🔒 APENAS VIP</span></div></div>`);
    document.querySelectorAll('#x1demo .ex button').forEach(b => b.onclick = () => { document.getElementById('t').value = 'Cliente: ' + b.textContent; document.getElementById('t').focus(); });
    const bloqueia = e => { if (usados() >= MAX) { e.stopImmediatePropagation(); e.preventDefault(); travar(); } };
    document.getElementById('ir').addEventListener('click', bloqueia, true);
    document.getElementById('t').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) bloqueia(e); }, true);
    placar(); if (usados() >= MAX) travar();
  });
})();
