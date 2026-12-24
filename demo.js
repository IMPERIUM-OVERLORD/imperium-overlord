// Demo WEB do IMPERIUM OVERLORD: mesmas abas, conteúdo de como o sistema gera renda (exemplos ilustrativos). Nada aqui chama servidor.
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const aviso = t => { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 3200); };
const kpis = arr => `<div class="kpis">${arr.map(([v, t, c]) => `<div class="kpi"><b${c ? ` style="color:${c}"` : ''}>${v}</b><span>${t}</span></div>`).join('')}</div>`;
const card = (t, p, itens = [], extra = '') => `<div class="card"><h4>${t}</h4>${p ? `<p>${p}</p>` : ''}${itens.length ? `<ul>${itens.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}${extra}</div>`;
const cab = (t, sub) => `<div class="d-cab"><h2>${t}</h2><p>${sub}</p></div>`;
const fluxo = (selo, titulo, desc, etapas, chave) => `<div class="d-fluxo"><div class="d-fluxo-topo"><div><small>● ${selo}</small><h3>${titulo}</h3><p>${desc}</p></div><div class="d-fluxo-n"><b>${chave}</b><span>ETAPAS ATIVAS</span></div></div><div class="d-barra"></div>
  <div class="d-etapas">${etapas.map(([ic, n, d, st], i) => `<div class="d-etapa"><div class="d-ico">${ic}</div><small>0${i + 1}</small><b>${n}</b><span>${d}</span><em class="${st === 'EM TESTE' ? 'am' : ''}">✔ ${st}</em></div>`).join('<i class="d-seta"></i>')}</div></div>`;

const hero = (selo, t, p) => `<div class="d-hero sobe"><small>● ${selo}</small><h2>${t}</h2><p>${p}</p></div>`;
const nums = arr => `<div class="kpis d-kpis" style="--cols:${arr.length}">${arr.map(([v, u, t], i) => `<div class="kpi sobe" style="animation-delay:${.08 * i + .15}s"><b><em data-n="${v}">${v}</em><small>${u}</small></b><span>${t}</span></div>`).join('')}</div>`;
const cartoes = (arr, min = 340) => `<div class="grade d-cards" style="--min:${min}px">${arr.map(([ic, t, p, it = []], i) => `<div class="card sobe" style="animation-delay:${.08 * i + .45}s"><i class="d-ic">${ic}</i><h4>${t}</h4>${p ? `<p>${p}</p>` : ''}${it.length ? `<ul>${it.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`).join('')}</div>`;
const titulo = (selo, t, p) => `<div class="d-hero sobe" style="margin-top:56px"><small>● ${selo}</small><h2 style="font-size:clamp(26px,2.8vw,40px)!important">${t}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
const rodape = t => `<div class="d-rodape sobe" style="animation-delay:1s">${t}</div>`;

const CAD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const ouro = () => `<div class="ouro" aria-hidden="true"><i class="raios"></i><i class="brilho"></i>${Array.from({ length: 46 }, (_, k) => `<b style="left:${(k * 37) % 100}%;--t:${3 + (k * 7) % 6}s;--d:${(k * .37) % 5}s;--s:${2 + (k * 5) % 5}px"></b>`).join('')}</div><div class="cofre-tag">◆ COFRE · CONTEÚDO DE ALTO VALOR ◆</div>`;
const vipCard = (tag, titulo, texto, itens) => `<article class="vip-card vip-grande"><div class="vip-conteudo"><div class="vip-labels"><span class="vip-tag">${CAD}${tag}</span><span class="vip-cat">ACESSO TRAVADO</span></div>
  <h3>${titulo}</h3><p>${texto}</p><ul class="vip-itens">${itens.map(x => `<li>${x}</li>`).join('')}</ul></div><button class="vip-cta" type="button">${CAD}APENAS VIP</button></article>`;

const ABAS = {
  dinheiro: () => `<div class="d-hero sobe"><small>● DINHEIRO · AO VIVO</small><h2>Como o Cérebro transforma trabalho em dinheiro</h2><p>Cada região cuida de uma parte da venda. Você decide e fecha; o resto ele lembra, calcula e executa.</p></div>` +
    `<div class="kpis d-kpis">${[['R$ 20', ' mil', 'faturados com um único cliente: foto vira vídeo, vídeo vira anúncio'], ['1', ' dia', 'da ideia ao anúncio rodando'], ['0', '', 'anúncios no ar sem a conta fechar'], ['24', ' h', 'leads e atendimento trabalhando enquanto você dorme'], ['13', '', 'regiões do cérebro puxando para o mesmo lado']].map(([v, u, t], i) => `<div class="kpi sobe" style="animation-delay:${.08 * i + .15}s"><b><em data-n="${v}">${v}</em><small>${u}</small></b><span>${t}</span></div>`).join('')}</div>` +
    `<div class="grade d-cards">${[
      ['💰', 'Onde o dinheiro entra', 'Três torneiras abertas ao mesmo tempo: serviço, produto físico e produto digital. O Cérebro mede qual rende mais e coloca energia nela primeiro.', ['Criativos que vendem, feitos para clientes', 'Placas NFC: produto físico com margem conferida', 'Skills e métodos: cria uma vez, vende sempre']],
      ['🧮', 'A conta fecha antes do anúncio', 'Preço − custo − frete − taxas − câmbio. O que sobra define quanto você pode pagar por cada venda. Se não sobra, o anúncio nem nasce.', ['CPA máximo calculado antes de gastar R$ 1', 'ROAS de empate sempre na tela', 'Prejuízo travado na origem']],
      ['🔁', 'O que vende vira molde', 'Cada criativo que converte volta para a memória com o número do lado. O próximo anúncio já começa de onde o último acertou.', ['Arquivo de criativos com resultado', 'Erro vira trava, acerto vira modelo', 'Nada começa do zero']],
      ['⏱️', 'Seu tempo vale mais', 'Tudo que se repete vira automação. Você fica só com o que ninguém faz por você: decidir e fechar.', ['Leads, agenda e relatórios no automático', 'Você entra na hora do fechamento', 'O sistema trabalha nos outros 90%']]
    ].map(([ic, t, p, it], i) => `<div class="card sobe" style="animation-delay:${.1 * i + .55}s"><i class="d-ic">${ic}</i><h4>${t}</h4><p>${p}</p><ul>${it.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    <div class="d-rodape sobe" style="animation-delay:1s"><b>Isto é o demo.</b> Na versão completa, os números são os da sua operação.</div>`,

  dropshipping: () => `<div class="d-hero sobe"><small>● LOJA · OPERAÇÃO NO AR</small><h2>Do fornecedor ao dinheiro na conta, sem pular etapa</h2><p>Sete regiões do cérebro trabalham em fila. Uma só começa quando a anterior aprova. É assim que a loja vende sem queimar dinheiro em anúncio.</p></div>
    <div class="l-esteira sobe" style="animation-delay:.2s"><div class="l-topo"><div><b>Esteira de venda</b><span>cada etapa confere a anterior antes de liberar a próxima</span></div><div class="l-cont"><em data-n="7">7</em>/7<small>ETAPAS ATIVAS</small></div></div>
      <div class="l-trilho"><i></i></div>
      <div class="l-etapas">${[['📦', 'Fornecedor', 'custo e frete lidos na fonte, nunca no chute', 'NO AR'], ['🧮', 'Margem', 'a conta fecha ou o produto não sobe', 'TRAVA LIGADA'], ['🛒', 'Loja', 'preço, estoque e checkout conferidos', 'ATIVO'], ['🖥️', 'Página', 'landing escrita para vender', 'NO AR'], ['🎬', 'Criativo', 'uma foto vira vídeo de 5 s', 'PRONTO'], ['📣', 'Anúncio', 'público e verba dentro do CPA', 'RODANDO'], ['💳', 'Venda', 'o pixel devolve o sinal e o ciclo aprende', 'ATIVO']].map(([ic, n, d, st], i) => `<div class="l-et" style="--i:${i}"><div class="l-ic">${ic}</div><small>0${i + 1}</small><b>${n}</b><span>${d}</span><em>✔ ${st}</em></div>`).join('')}</div></div>
    <div class="grade d-cards l-valor">${[
      ['🛡️', 'Prejuízo barrado na porta', 'Antes de qualquer centavo em anúncio, o Cérebro faz a conta inteira. Se não sobra lucro, o produto não entra na loja.', ['Custo real, frete, taxas e câmbio', 'CPA máximo definido antes do anúncio', 'Alerta vermelho se a margem cair']],
      ['⚡', 'Produto novo no ar em horas', 'Fornecedor, página, criativo e anúncio saem prontos e na ordem. Nada fica esperando você lembrar do próximo passo.', ['Página montada a partir do produto', 'Criativo gerado de uma foto', 'Checklist que ninguém esquece']],
      ['🧠', 'Cada venda deixa o próximo anúncio melhor', 'O que converteu volta para a memória com o número do lado. A loja aprende sozinha qual produto, página e vídeo funcionam.', ['Histórico de criativos com resultado', 'Produto fraco sai, forte escala', 'Decisão por dado, não por palpite']]
    ].map(([ic, t, p, it], i) => `<div class="card sobe" style="animation-delay:${.1 * i + .5}s"><i class="d-ic">${ic}</i><h4>${t}</h4><p>${p}</p><ul>${it.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    <div class="d-hero sobe" style="animation-delay:.8s;margin-top:38px"><small>● VITRINE</small><h2 style="font-size:clamp(24px,2.6vw,34px)">O que já passou pela esteira</h2><p>Físico, digital e serviço. A mesma esteira serve para os três.</p></div>
    <div class="l-prods">${[['📲', 'Placas NFC', 'O cliente encosta o celular e avalia na hora. Produto físico com margem conferida.', 'FÍSICO'], ['💊', 'Kit saúde', 'Loja montada do fornecedor ao checkout, com a trava de margem ligada.', 'FÍSICO'], ['📘', 'Skills · Parte 01', 'Método empacotado: cria uma vez, vende sem estoque.', 'DIGITAL'], ['👑', 'Skills Avançadas', 'A versão completa, só para quem é VIP.', 'DIGITAL VIP'], ['🎯', 'Criativos para clientes', 'Foto vira vídeo, vídeo vira anúncio. Foi assim que veio o cliente de R$ 20 mil.', 'SERVIÇO'], ['🎞️', 'Vídeos curtos', 'Canal que monetiza com a mesma fábrica de vídeo.', 'CONTEÚDO']].map(([ic, t, d, tag], i) => `<div class="l-prod sobe" style="animation-delay:${.06 * i + .9}s"><span class="l-tag">${tag}</span><div class="l-pic">${ic}</div><b>${t}</b><p>${d}</p></div>`).join('')}</div>
    <div class="d-rodape sobe" style="animation-delay:1.3s"><b>Na versão completa</b> a esteira vem ligada nas suas contas: fornecedor, loja, página e anúncio conversando entre si. Aqui é a demonstração.</div>`,

  marketing: () => hero('MARKETING · CAMPANHA RODANDO', 'Anúncio que nasce sabendo o que vende', 'O Cérebro testa ganchos, guarda o que segurou o público e monta o próximo criativo a partir do vencedor. Você não chuta: escolhe entre o que já provou que funciona.') +
    nums([['12', '', 'criativos testados na mesma semana'], ['1', ',8 s', 'gancho que mais segurou a atenção'], ['147', '', 'conversas abertas pelo anúncio'], ['585', '%', 'ROAS da melhor campanha']]) +
    `<div class="l-esteira sobe" style="animation-delay:.3s"><div class="l-topo"><div><b>Painel da campanha</b><span>o que o Cérebro olha antes de você abrir o gerenciador</span></div><div class="l-cont" style="color:#4ade80;text-shadow:0 0 26px rgba(74,222,128,.45)">+24<small>% EM VENDAS</small></div></div><div class="l-trilho"><i></i></div>
    <div class="l-etapas" style="grid-template-columns:repeat(6,1fr)">${[['🖱️', 'Cliques', '1.240', 'NO ALVO'], ['💸', 'Custo/clique', 'R$ 0,38', 'BAIXO'], ['🎟️', 'Ticket médio', 'R$ 197', 'SAUDÁVEL'], ['🎯', 'CPA', 'dentro do máximo', 'LIBERADO'], ['👥', 'Públicos', '6 testados', 'ATIVO'], ['🔁', 'Retorno', '2,1×', 'ESCALAR']].map(([ic, n, d, st], i) => `<div class="l-et" style="--i:${i}"><div class="l-ic">${ic}</div><b>${n}</b><span style="font:800 20px Montserrat,sans-serif;color:#fff;min-height:auto">${d}</span><em>✔ ${st}</em></div>`).join('')}</div></div>` +
    cartoes([['🎬', 'Foto vira vídeo', 'Uma foto do produto vira um vídeo de 5 segundos. Barato, rápido e foi o formato que mais vendeu.', ['Sem câmera, sem estúdio', 'Pronto para Reels, TikTok e Ads']], ['❓', 'Gancho em pergunta', 'O título pergunta, o público responde nos comentários e o alcance sobe sozinho.', ['Comentário vira entrega grátis', 'Algoritmo trabalha a seu favor']], ['✍️', 'Copy que soa gente', 'Texto de venda sem clichê e sem cara de IA. Lê como conversa, converte como anúncio.', ['Passa por revisão antes de subir', 'Nada de promessa vazia']], ['🧪', 'Teste A/B de ganchos', 'Várias aberturas para o mesmo vídeo. Fica a que segura mais; a perdedora vira aprendizado.', ['Decisão por número', 'Vencedor vira molde']]], 300) +
    rodape('<b>Números ilustrativos.</b> Na versão completa o painel lê as suas campanhas de verdade.'),

  monetizacao: () => hero('MONETIZAÇÃO · 5 FRENTES', 'Várias torneiras, um cérebro só', 'Serviço paga as contas hoje, produto escala amanhã e conteúdo traz o cliente de graça. O Cérebro mostra onde colocar energia agora.') +
    nums([['3', '', 'frentes de receita ao mesmo tempo'], ['1', '×', 'cria uma vez, vende várias'], ['0', '', 'mensalidade de plataforma'], ['5', '', 'caminhos para o dinheiro entrar']]) +
    cartoes([['🤝', 'Serviço', 'Contrato com cliente. Esforço alto no início, dinheiro rápido.', ['Cérebro cria os criativos', 'Lembra de cada cliente', 'Escala: média']], ['📦', 'Produto físico', 'Loja + anúncio com a margem conferida antes.', ['Confere a conta inteira', 'Monta a campanha', 'Escala: boa']], ['💾', 'Produto digital', 'Checkout direto. Depois de pronto, o esforço quase some.', ['Empacota o que você sabe', 'Vende sem estoque', 'Escala: alta']], ['📺', 'Conteúdo', 'Canal e redes trazem cliente sem pagar anúncio.', ['Roteiro, voz e edição na esteira', 'Agenda automática', 'Escala: alta']], ['🔗', 'Indicação', 'Cliente satisfeito traz o próximo.', ['Lembra de pedir na hora certa', 'Custo quase zero', 'Escala: sustentada']]], 260) +
    rodape('<b>A regra:</b> serviço financia, produto escala, conteúdo alimenta os dois.'),

  empresa: () => hero('EMPRESA · AUTOSSUSTENTÁVEL', 'Uma empresa que aprende enquanto trabalha', 'Você ensina uma vez. Depois a tarefa vira rotina e roda sozinha, como um funcionário que nunca esquece.') +
    nums([['22', '', 'agentes trabalhando como equipe'], ['13', '', 'regiões do cérebro'], ['1', '', 'dono no comando'], ['7', '', 'etapas do produto à venda'], ['9', '/24', 'tarefas já automatizadas · meta: todas']]) +
    `<div class="l-esteira sobe" style="animation-delay:.3s"><div class="l-topo"><div><b>O ciclo que se paga</b><span>o lucro volta para o caixa e financia o próximo produto</span></div><div class="l-cont">∞<small>REPETE</small></div></div><div class="l-trilho"><i></i></div>
    <div class="l-etapas" style="grid-template-columns:repeat(5,1fr)">${[['🎯', 'Decidir', 'você define a meta'], ['🧠', 'Lembrar', 'o cérebro guarda o como'], ['⚙️', 'Executar', 'os agentes fazem'], ['📊', 'Medir', 'o que vendeu e o que não'], ['🔁', 'Repetir', 'o que funciona vira padrão']].map(([ic, n, d], i) => `<div class="l-et" style="--i:${i}"><div class="l-ic">${ic}</div><small>0${i + 1}</small><b>${n}</b><span>${d}</span></div>`).join('')}</div></div>` +
    titulo('OPERAÇÃO NO AUTOMÁTICO', 'Quem faz cada parte hoje', 'A meta é tirar você de tudo que não for decisão.') +
    `<div class="e-quem sobe" style="animation-delay:.6s">${[['🔔', 'Lead', 'chega pelo anúncio', 'AGENTE'], ['💬', 'Atendimento', 'primeira resposta', 'CLAUDE'], ['🤝', 'Fechamento', 'X1 com o cliente', 'VOCÊ'], ['🧾', 'Pedido', 'loja registra', 'AGENTE'], ['📦', 'Entrega', 'fornecedor envia', 'AGENTE'], ['📈', 'Relatório', 'o que sobrou', 'CLAUDE'], ['🎬', 'Novo criativo', 'do molde que vendeu', 'CLAUDE'], ['✅', 'Repetir', 'sem esforço', 'AGENTE']].map(([ic, t, d, q]) => `<div class="l-prod"><span class="l-tag q-${q === 'VOCÊ' ? 'voce' : q.toLowerCase()}">${q}</span><div class="l-pic">${ic}</div><b>${t}</b><p>${d}</p></div>`).join('')}</div>` +
    rodape('<b>Você só aparece no fechamento.</b> O resto é equipe digital.'),

  fabrica: () => hero('FÁBRICA · PRODUZINDO', 'Uma fábrica de conteúdo que não para', 'Roteiro, voz, imagem, edição e agenda numa esteira só. Cada peça passa por todas as estações e sai pronta para vender.') +
    nums([['12', '', 'tipos de peça na esteira'], ['6', '', 'estações por peça'], ['3', '', 'em produção ao mesmo tempo'], ['100', '%', 'aprovadas antes de publicar']]) +
    `<div class="ap-bloco sobe" style="animation-delay:.35s"><div class="ap-exp"><small>● VOCÊ SÓ DECIDE</small><h3>Aprovou, agendou. Agendou, monetiza.</h3>
      <p>A fábrica entrega o vídeo pronto na sua fila. Você assiste, aperta <b class="ok">APROVAR</b> ou <b class="no">REPROVAR</b>. Aprovado, ele já entra na agenda do YouTube no melhor horário e começa a gerar visualizações, monetização e clientes. Reprovado, volta para a fábrica com o motivo e é refeito.</p>
      <ol><li><i>1</i>A fábrica produz e coloca na fila</li><li><i>2</i>Você aprova ou reprova com um clique</li><li><i>3</i>Aprovado = agendado no YouTube na hora</li><li><i>4</i>O vídeo trabalha por você: views, receita, leads</li></ol>
      <div class="ap-placar"><div><b id="apAg">0</b><span>agendados</span></div><div><b id="apRf">0</b><span>voltaram p/ fábrica</span></div><div><b id="apVw">0</b><span>views previstas / mês</span></div></div></div>
    <div class="ap-fila"><div class="ap-cab"><span>FILA DE APROVAÇÃO</span><em id="apRest">3 aguardando</em></div><div id="apCard"></div></div></div>` +
    `<div class="f-grade">${[['🎬', 'Anúncio foto → vídeo', 'CRIATIVO'], ['❓', 'Short com gancho em pergunta', 'CANAL'], ['🛒', 'Página de vendas', 'LOJA'], ['📦', 'Vídeo de produto', 'CRIATIVO'], ['✂️', 'Corte de live', 'CANAL'], ['🚀', 'Story de lançamento', 'REDES'], ['🎥', 'VSL curta', 'OFERTA'], ['⭐', 'Depoimento editado', 'PROVA'], ['🖼️', 'Carrossel de oferta', 'REDES'], ['🛡️', 'Resposta a objeção', 'X1'], ['📘', 'Tutorial de uso', 'PÓS-VENDA'], ['🧪', 'Teste A/B de ganchos', 'CRIATIVO']].map(([ic, t, a], i) => `<div class="l-prod sobe" style="animation-delay:${.05 * i + .4}s"><span class="l-tag">${a}</span><div class="l-pic">${ic}</div><b>${t}</b><div class="f-barra"><i style="--d:${(i % 5) * .6}s"></i></div><p class="f-st">roteiro · voz · imagem · edição · revisão · agenda</p></div>`).join('')}</div>` +
    rodape('<b>Na versão completa</b> a fábrica roda nas suas contas e agenda sozinha o que você aprovar.'),

  areas: () => hero('ÁREAS DA VIDA · MAPA', 'Cada área com o seu conhecimento guardado', 'Renda, empresa, saúde, metas, estudos e vida. O Cérebro conecta tudo, então uma decisão numa área já melhora as outras.') +
    cartoes([['💰', 'Renda', '', ['Criativos para clientes: o primeiro dinheiro grande veio daqui', 'Placas NFC e loja com margem conferida', 'Skills empacotadas: cria uma vez, vende sempre', 'Meta do mês revisada toda semana']], ['🏢', 'Empresa', '', ['Equipe de agentes, cada um com uma função', 'O que se repete vira automação', 'Dinheiro, loja e produção numa tela', 'Tudo salvo e versionado']], ['📺', 'Mídias', '', ['Roteiro, voz, edição e agenda numa esteira', 'Pergunta no título e pedido de comentário', 'Live vira vários cortes curtos', 'Título e descrição pensados para busca']], ['📈', 'Finanças', '', ['A conta fecha antes do anúncio', 'Quanto dá para pagar por venda', 'O mínimo que a campanha precisa devolver', 'Lucro volta e financia o próximo produto']], ['🤝', 'Clientes', '', ['Respostas prontas para o "vou pensar"', 'Lembra de cada cliente e do que ele quer', 'Resultado de um vira argumento para o outro', 'Cliente feliz traz o próximo']],
      ['❤️', 'Saúde', '', ['Sono, treino e alimentação no mesmo painel', 'Lembrete de pausa quando o trabalho aperta', 'Energia é o primeiro ativo da empresa', 'Rotina que se mantém sem força de vontade']],
      ['🎯', 'Metas', '', ['Uma meta no comando, revisada toda semana', 'Cada meta quebrada em passos pequenos', 'Progresso medido, não sentido', 'O Cérebro avisa quando sai do rumo']],
      ['🎓', 'Estudos', '', ['O que você aprende vira habilidade guardada', 'Resumo e revisão no tempo certo', 'Conhecimento ligado ao que gera renda', 'Nada aprendido se perde']],
      ['🧭', 'Vida', '', ['Tempo com quem importa também entra na agenda', 'Decisões grandes anotadas com o porquê', 'Pausas e conversas para organizar a cabeça', 'Trabalhar para viver, não o contrário']]], 280).replace(/class="grade d-cards" style="[^"]*"/, 'class="grade d-cards a-areas"') +
    rodape('<b>Na versão completa</b> você liga as suas áreas e o Cérebro passa a lembrar por você.'),

  skills: () => {
    const sk = [['criativo-foto-video', 'Transforma a foto do produto num vídeo que vende.'], ['copy-humana', 'Texto de venda sem cara de IA.'], ['margem', 'Confere a conta antes de anunciar.'], ['x1-fechamento', 'Respostas para destravar a venda.'], ['fabrica-shorts', 'Shorts com gancho e agenda automática.'], ['landing', 'Página de vendas de uma tela.']];
    return hero('SKILLS · 56 HABILIDADES', 'Habilidades que o Cérebro executa sozinho', 'Cada skill é um processo que já deu certo, empacotado para repetir sem erro. Você pede, ele faz do jeito que funciona.') +
    nums([['56', '', 'skills prontas'], ['9', '', 'categorias'], ['16', '', 'comandos de terminal'], ['11', '', 'scripts automáticos']]) +
    `<input id="buscaSkill" placeholder="buscar skill ou pedido…" disabled>
    <nav class="cat-skills d-cats">${['Tudo 56', 'Criação de vídeo 10', 'Edição 10', 'Pipeline 16', 'Modelos 13', 'Fonte 56', 'Terminal 16', 'Scripts automatizados 11', 'Negócio e copy 9'].map((c, i) => `<button class="${i ? '' : 'on'}">${c}</button>`).join('')}</nav>
    <div class="d-vipzona">${ouro()}<div class="d-borrado grade">${sk.map(([t, d]) => `<div class="card sk-demo"><small>RENDA · SKILL</small><h4>${t}</h4><p>${d}</p><ul><li>FAZ ···········</li><li>CHAME ········</li><li>ENTREGA ······</li></ul></div>`).join('')}</div>
    ${vipCard('VIP PARTE II', 'Skills Avançadas', 'Transforme sua IA em um verdadeiro cérebro empresarial. Com as habilidades certas, ela pode criar negócios, desenvolver soluções, conquistar clientes, automatizar operações e construir fontes de renda. Não é apenas uma IA que responde: é uma estrutura que transforma ideias em resultados.', ['Do criativo ao fechamento, sem lacuna no meio', 'Cada skill com o passo a passo que já deu resultado', 'Liberadas depois da base, para você usar do jeito certo'])}</div>`;
  },

  scripts: () => hero('SCRIPTS · AUTOMAÇÃO DIÁRIA', 'O trabalho chato roda sozinho', 'Você não precisa contratar alguém para cada tarefa repetitiva. O Cérebro organiza, executa, monitora e conecta processos para sua empresa trabalhar com menos intervenção humana.') +
    nums([['25', '', 'automações disponíveis'], ['0', ',1 s', 'busca de decisões'], ['24', '/7', 'monitoramento de processos'], ['1', '×', 'backup semanal']]) +
    `<div class="l-esteira sobe" style="animation-delay:.3s"><div class="l-topo"><div><b>Um dia no automático</b><span>o que roda sozinho, hora a hora, sem você abrir nada</span></div><div class="l-cont" style="color:#38bdf8;text-shadow:0 0 26px rgba(56,189,248,.45)">24<small>HORAS LIGADO</small></div></div><div class="l-trilho"><i></i></div>
    <div class="l-etapas s-dia">${[['07:00', '☀️', 'Bom dia', 'resumo do dia, agenda e pendências'], ['08:00', '📋', 'Leads', 'contatos novos de todos os canais numa lista'], ['10:00', '🧮', 'Margem', 'confere custo e câmbio antes dos anúncios'], ['12:00', '📅', 'Postagem', 'vídeos aprovados saem no horário certo'], ['15:00', '💬', 'Follow-up', 'lembra quem precisa de resposta'], ['18:00', '📊', 'Relatório', 'vendeu, gastou, sobrou'], ['23:00', '💾', 'Backup', 'tudo salvo e versionado']].map(([h, ic, n, d], i) => `<div class="l-et" style="--i:${i}"><small class="s-hora">${h}</small><div class="l-ic">${ic}</div><b>${n}</b><span>${d}</span></div>`).join('')}</div></div>` +
    [['DINHEIRO', 'Controle financeiro e comercial', [['🧮', 'checar_margem.py', 'Confere preço, custo, frete, taxas e câmbio antes de anunciar.'], ['📋', 'leads_do_dia.py', 'Reúne leads de todos os canais em uma lista.'], ['📊', 'relatorio_vendas.py', 'Calcula vendas, gastos, faturamento e lucro.'], ['💰', 'fluxo_caixa.py', 'Organiza entradas, saídas e previsões financeiras.'], ['🚨', 'alerta_prejuizo.py', 'Identifica operações que estão gerando prejuízo.'], ['🎯', 'metas_empresa.py', 'Acompanha metas e mostra o que falta alcançar.']]],
     ['PRODUÇÃO', 'Criação e execução automática', [['🎬', 'foto_para_video.sh', 'Transforma imagens em vídeos publicitários.'], ['📅', 'agenda_posts.sh', 'Agenda conteúdos aprovados.'], ['✍️', 'criador_anuncios.py', 'Produz variações de textos para campanhas.'], ['🖼️', 'organizar_midias.py', 'Classifica imagens, vídeos e materiais por projeto.'], ['📦', 'catalogar_produtos.py', 'Organiza produtos, preços, descrições e SKUs.']]],
     ['CLIENTES', 'Relacionamento e oportunidades', [['👥', 'crm_automatico.py', 'Organiza clientes e histórico de interações.'], ['📩', 'followup.py', 'Identifica clientes que precisam de acompanhamento.'], ['⭐', 'pos_venda.py', 'Organiza pedidos de avaliação e satisfação.'], ['🔔', 'lembrete_clientes.py', 'Sinaliza contatos e compromissos pendentes.']]],
     ['MEMÓRIA', 'Reflexos do Cérebro', [['🔎', 'lembrar.sh', 'Localiza decisões, clientes e informações rapidamente.'], ['🛡️', 'portao_margem.sh', 'Impede a liberação de campanhas fora dos critérios financeiros.'], ['💾', 'backup_semanal.sh', 'Salva e versiona os dados automaticamente.'], ['🧠', 'mapear_projetos.py', 'Identifica arquivos, relações e informações de cada projeto.'], ['📚', 'historico_decisoes.py', 'Recupera decisões anteriores e seus motivos.']]]
    ].map(([selo, t, it]) => titulo(selo, t, '') + cartoes(it.map(([ic, n, d]) => [ic, `<span class="mono">${n}</span>`, d]), 300).replace(/style="--min:[^"]*"/, `style="--cols:${it.length === 6 ? 3 : it.length}"`)).join('') +
    titulo('INFRAESTRUTURA OPERACIONAL', 'Mais cinco automações que valorizam a empresa', 'O Cérebro como a infraestrutura que mantém a operação funcionando, mesmo quando você não está olhando.') +
    `<div class="s-extra">${[['📡', 'radar_oportunidades.py', 'Identifica oportunidades comerciais, tarefas paradas e possíveis fontes de receita.'], ['🚑', 'detectar_falhas.py', 'Monitora processos e identifica erros antes que virem problemas maiores.'], ['🌐', 'inteligencia_mercado.py', 'Reúne informações de mercado e organiza dados para apoiar decisões.'], ['🗓️', 'fiscal_projetos.py', 'Acompanha prazos, entregas, pendências e andamento dos projetos.'], ['🧩', 'recuperar_contexto.py', 'Recupera o contexto de trabalhos anteriores sem precisar explicar tudo novamente.']].map(([ic, n, d], i) => `<div class="l-prod sobe" style="animation-delay:${.08 * i + .3}s"><span class="s-num">0${i + 1}</span><div class="l-pic">${ic}</div><b class="mono">${n.replace(/_/g, '_<wbr>')}</b><p>${d}</p></div>`).join('')}</div>` +
    `<div class="s-tese sobe" style="animation-delay:.6s">Cada script elimina uma tarefa que alguém teria que fazer <b>manualmente, todos os dias</b>.</div>` +
    rodape('<b>Na versão completa</b> os scripts vêm prontos e configurados para a sua operação.'),

  lab: () => hero('LAB · PORTÃO DE MARGEM', 'Veja o Cérebro decidir se um anúncio pode subir', 'Antes de gastar R$ 1 em anúncio, ele fecha a conta inteira. Se não sobrar dinheiro para pagar a venda, ele trava.') +
    `<div class="d-lab sobe" style="animation-delay:.3s"><div class="d-lab-topo"><b>● LAB</b> PORTÃO DE MARGEM <span>alvo: córtex orbitofrontal</span><em>· EXECUÇÃO LOCAL ·</em></div>
    <div class="d-lab-g"><div class="d-term"><small>● TTY1 · EXECUÇÃO</small><pre class="digita">${['$ python3 checar_margem.py --produto exemplo', '<span>lendo custo e frete na fonte…</span> ok', ' ', 'preço de venda          R$ 197,00', 'custo do produto        R$  48,20', 'frete                   R$  22,90', 'taxas (gateway + loja)  R$  13,80', 'câmbio com folga        R$   6,10', '───────────────────────────────────', 'sobra por venda         R$ 106,00', '<b>CPA máximo  R$ 106,00</b>   ROAS de empate  1,86', ' ', '<b style="color:#22c55e">✔ PODE ANUNCIAR</b>'].map((l, i) => `<i style="--d:${.6 + i * .28}s">${l}</i>`).join('')}</pre></div>
    <div class="d-side"><small>● CÉREBRO · QG</small><p><b>O que está acontecendo</b><br>Antes de qualquer anúncio, o cérebro fecha a conta inteira. Se não sobrar dinheiro para pagar o anúncio, ele trava e não deixa subir.</p>
    <small>● INTEL CAPTURADA</small><pre>sobra        R$ 106
CPA máx      R$ 106
ROAS empate    1,86
status    liberado</pre></div></div></div>` +
    cartoes([['🛡️', 'Trava de verdade', 'Se a conta não fecha, o gerenciador de anúncios nem abre.'], ['💱', 'Câmbio com folga', 'Dólar com margem de segurança: nada de surpresa no cartão.'], ['📐', 'CPA e ROAS na hora', 'Você sabe quanto pode pagar por venda antes de começar.']], 300) +
    titulo('LAB · SOB MEDIDA', 'O LAB se adapta ao seu negócio', 'O portão de margem é só um exemplo. No LAB o Cérebro se conecta aos sistemas que você já usa, aprende o conhecimento da sua empresa e ganha módulos feitos para a sua necessidade.') +
    (() => { const N = [['📊', 'Planilhas'], ['👥', 'CRM'], ['🛒', 'Loja online'], ['💬', 'WhatsApp'], ['💰', 'Financeiro'], ['📅', 'Agenda'], ['🔌', 'APIs'], ['📚', 'Seus documentos']];
      const pos = N.map((_, i) => { const a = i / N.length * Math.PI * 2 - Math.PI / 2; return [50 + 40 * Math.cos(a), 50 + 38 * Math.sin(a)]; });
      return `<div class="lab-hub sobe" style="animation-delay:.3s"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${pos.map(([x, y], i) => `<line x1="50" y1="50" x2="${x}" y2="${y}" style="--d:${i * .25}s"/>`).join('')}</svg>
        <div class="lab-nucleo"><i>🧠</i><b>CÉREBRO</b><small>integração central</small></div>
        ${N.map(([ic, t], i) => `<div class="lab-no" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--d:${i * .25}s"><i>${ic}</i><span>${t}</span></div>`).join('')}</div>`; })() +
    cartoes([['🔌', 'Integrar outros sistemas', 'Loja, planilha, CRM, financeiro, agenda ou qualquer sistema com API. O Cérebro lê e escreve onde a sua empresa já trabalha.', ['Sem trocar o que já funciona', 'Dados de vários lugares numa decisão só']], ['📚', 'Absorver conhecimento', 'Seu método, seus processos, seus documentos e o jeito como você atende viram memória que o Cérebro usa todo dia.', ['Playbooks e regras da casa', 'Nada se perde quando alguém sai']], ['🛠️', 'Personalizar o que precisar', 'Se a sua operação pede algo que não existe, o LAB cria: uma trava, um relatório, uma automação, um agente novo.', ['Feito para o seu caso, não genérico', 'Testado no LAB antes de ir para a operação']]], 320) +
    `<div class="l-esteira sobe" style="animation-delay:.5s;margin-top:44px"><div class="l-topo"><div><b>Como um módulo novo nasce</b><span>do pedido ao uso diário, sem quebrar o que já roda</span></div><div class="l-cont" style="color:#4ade80;text-shadow:0 0 26px rgba(74,222,128,.45)">4<small>PASSOS</small></div></div><div class="l-trilho"><i></i></div>
    <div class="l-etapas" style="grid-template-columns:repeat(4,1fr)">${[['🗣️', 'Você explica', 'o que precisa resolver, do seu jeito'], ['🧩', 'O LAB monta', 'integração, conhecimento ou módulo novo'], ['🧪', 'Teste seguro', 'roda no LAB, sem mexer na operação'], ['🚀', 'Vai para o dia a dia', 'aprovado, entra no Cérebro e trabalha sozinho']].map(([ic, n, d], i) => `<div class="l-et" style="--i:${i}"><div class="l-ic">${ic}</div><small>0${i + 1}</small><b>${n}</b><span>${d}</span></div>`).join('')}</div></div>` +
    rodape('<b>Valores ilustrativos.</b> Na versão completa a conta usa os seus custos reais, e o LAB é montado para a sua operação.'),

  paperclip: () => cab('Paperclip', 'Agentes do cérebro: cada um com uma função na empresa') + `<div class="grade">${[['Agente Central', 'Recebe e distribui', 'ativo'], ['Agente Memória', 'Clientes, números e decisões', 'ativo'], ['Agente Estratégia', 'Metas e margem', 'ativo'], ['Agente Segurança', 'Backup e conferência', 'vigilante'], ['Agente Automação', 'Leads, agenda e relatórios', 'ativo'], ['Agente Renda', 'Aprende com o que vende', 'ativo']].map(([t, d, s]) => card(t, d, [], `<span class="d-st">● ${s}</span>`)).join('')}</div>`,

  n8n: () => cab('n8n', 'Reflexos: o que roda sozinho, sem você') + `<div class="d-tabela"><div class="d-tl d-th"><span>Fluxo</span><span>Entrada</span><span>Saída</span><span>Status</span><span>Disparos</span></div>
    ${[['Lead novo', 'formulário / anúncio', 'painel + WhatsApp', 'ativo', '412'], ['Pedido pago', 'loja', 'fornecedor + planilha', 'ativo', '94'], ['Vídeo aprovado', 'fábrica', 'agenda do canal', 'ativo', '208'], ['Relatório diário', 'vendas + anúncios', 'resumo no celular', 'ativo', '61'], ['Backup', 'todo o cérebro', 'cópia versionada', 'ativo', '52']].map(l => `<div class="d-tl">${l.map((c, i) => `<span>${i === 3 ? `<em>● ${c}</em>` : c}</span>`).join('')}</div>`).join('')}</div><p class="d-nota">Exemplo ilustrativo.</p>`
};


const ALVO = { dinheiro: 'dinheiro', monetizacao: 'monetizacao', areas: 'areas', scripts: 'scripts' };
const feito = new Set();
function render(k) {
  if (feito.has(k) || !ABAS[k]) return; feito.add(k);
  const sec = $('#aba-' + k);
  sec.innerHTML = `<div class="d-wrap">${ABAS[k]()}</div>`;
  // movimento: tilt 3D + luz no cursor + revelar ao rolar
  sec.querySelectorAll('.card, .l-prod, .l-et, .kpi').forEach(el => {
    el.classList.add('tilt');
    el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
      el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 8}deg) rotateY(${(x - .5) * 10}deg) translateY(-6px)`; });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('vis'); io.unobserve(en.target); } }), { threshold: .12 });
  sec.querySelectorAll('.l-prods, .d-rodape, .d-cards').forEach(el => { el.classList.add('revela'); io.observe(el); });
  sec.querySelectorAll('[data-n]').forEach(el => { const alvo = parseFloat(el.dataset.n.replace(/[^\d.]/g, '')), pre = el.dataset.n.replace(/[\d.]+/, '#'); if (!alvo) return; const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / 1400), v = Math.round(alvo * (1 - Math.pow(1 - k, 3))); el.textContent = pre.replace('#', v); if (k < 1) requestAnimationFrame(f); })(t0); });
  if (k === 'fabrica') {
    const fila = [['🛸', 'O mistério que a NASA nunca explicou', 'Longo · 12 min · documentário', 'qui 19:00', 4200], ['❓', 'Você sabe por que o céu é azul?', 'Short · 38 s · gancho em pergunta', 'sex 12:00', 9800], ['🎬', 'Anúncio: placa NFC em 5 segundos', 'Criativo · 5 s · foto → vídeo', 'sáb 18:30', 2600]];
    let i = 0, ag = 0, rf = 0, vw = 0; const box = sec.querySelector('#apCard');
    const conta = (id, alvo) => { const el = sec.querySelector(id), ini = +el.dataset.v || 0, t0 = performance.now(); el.dataset.v = alvo; (function f(t) { const q = Math.min(1, (t - t0) / 900); el.textContent = Math.round(ini + (alvo - ini) * q).toLocaleString('pt-BR'); if (q < 1) requestAnimationFrame(f); })(t0); };
    const mostra = () => {
      sec.querySelector('#apRest').textContent = (fila.length - i) ? `${fila.length - i} aguardando` : 'fila zerada';
      if (i >= fila.length) { box.innerHTML = `<div class="ap-fim"><i>✅</i><b>Fila zerada</b><p>Tudo o que você aprovou já está agendado e trabalhando. A fábrica continua produzindo os próximos.</p><button class="ap-btn ok" type="button">VER DE NOVO ↺</button></div>`; box.querySelector('button').onclick = () => { i = 0; mostra(); }; return; }
      const [ic, t, tipo] = fila[i];
      box.innerHTML = `<div class="ap-item entra"><div class="ap-capa"><i>${ic}</i><span>PRÉVIA DO VÍDEO</span><small>na versão completa o vídeo toca aqui</small></div><b>${t}</b><p>${tipo}</p>
        <div class="ap-bts"><button class="ap-btn no" type="button">✖ REPROVAR</button><button class="ap-btn ok" type="button">✔ APROVAR</button></div><div class="ap-motivo"></div></div>`;
      const it = box.querySelector('.ap-item');
      it.querySelector('.ok').onclick = () => {
        const [, , , quando, v] = fila[i]; ag++; vw += v; conta('#apAg', ag); conta('#apVw', vw);
        it.classList.add('aprovado'); it.querySelector('.ap-bts').innerHTML = `<div class="ap-selo ok"><i>▶</i><div><b>Agendado no YouTube</b><span>${quando} · melhor horário do seu público</span></div></div>`;
        setTimeout(() => { it.classList.add('sai'); setTimeout(() => { i++; mostra(); }, 450); }, 1800);
      };
      it.querySelector('.no').onclick = () => {
        const m = it.querySelector('.ap-motivo'); m.innerHTML = `<span>Qual o motivo?</span>${['gancho fraco', 'voz', 'imagem', 'texto'].map(x => `<button type="button">${x}</button>`).join('')}`; m.classList.add('on');
        m.querySelectorAll('button').forEach(bt => bt.onclick = () => { rf++; conta('#apRf', rf); it.classList.add('reprovado');
          const mot = bt.textContent, conserto = { 'gancho fraco': 'Reescrevendo os 3 primeiros segundos', 'voz': 'Gravando a narração de novo', 'imagem': 'Gerando cenas novas', 'texto': 'Revisando legenda e título' }[mot];
          m.classList.remove('on'); it.querySelector('.ap-bts').style.visibility = 'hidden';
          it.querySelector('.ap-capa').insertAdjacentHTML('beforeend', `<div class="ap-volta"><i class="gira">↺</i><b>Voltou para a fábrica</b><span class="mot">motivo: <u>${mot}</u></span>
            <ul>${[['Motivo anotado na memória', 'o erro vira regra'], [conserto, 'a fábrica refaz sozinha'], ['Devolvido à sua fila', 'pronto para aprovar de novo']].map(([t, d], k) => `<li style="--d:${.5 + k * .9}s"><em></em><div><b>${t}</b><small>${d}</small></div></li>`).join('')}</ul></div>`);
          setTimeout(() => { it.classList.add('sai'); setTimeout(() => { i++; mostra(); }, 450); }, 4300); });
      };
    };
    mostra();
  }
  if (k === 'skills') sec.querySelector('.vip-cta').onclick = e => { const c = e.target.closest('.vip-card'); c.classList.remove('treme'); void c.offsetWidth; c.classList.add('treme'); aviso('Acesso travado: exclusivo para VIP.'); };
}

document.querySelectorAll('nav button[data-aba]').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button,.aba').forEach(x => x.classList.remove('on'));
  b.classList.add('on'); $('#aba-' + b.dataset.aba).classList.add('on');
  const mf = $('#mapaFrame');
  if (b.dataset.aba === 'mapa' && mf.dataset.on !== '1') { mf.src = 'mapa.html?v=26'; mf.dataset.on = '1'; }   // 20/12: o Arquiteto fica carregado ao trocar de aba (antes: about:blank e recarga de 143 KB + 3D a cada volta)
  const REAL = { edital: 'pg-edital.html', autonomia: 'pg-empresa.html', fornecedores: 'pg-fornecedores.html', documentos: 'pg-documentos.html', comercial: 'pg-comercial.html', dinheiro: 'pg-editais.html', dropshipping: 'pg-propostas.html', marketing: 'pg-contratos.html', financeiro: 'pg-financeiro.html', search: 'pg-search.html', prospeccao: 'pg-prospeccao.html', garimpo: 'pg-garimpo.html', readequada: 'pg-readequada.html', exequibilidade: 'pg-exequibilidade.html', avatares: 'pg-avatares.html', edicao: 'pg-edicao.html', x1: 'pg-x1.html', vozes: 'pg-vozes.html' };
  if (REAL[b.dataset.aba]) { const k = b.dataset.aba, sec = $('#aba-' + k); if (!sec.querySelector('iframe')) {
    const fr = `<iframe class="real" src="${REAL[k]}" title="${k}"></iframe>`;
    if (k === 'edicao') sec.innerHTML = `<div class="d-wrap">${hero('EDIÇÃO · ESTÚDIO', 'Material bruto entra, vídeo pronto sai', 'O editor do Cérebro escolhe o modelo, monta a timeline, corta, legenda e coloca trilha no ritmo certo. Você só aprova.')}
      ${cartoes([['🎛️', '19 modelos prontos', 'Cada formato que já viralizou vira um modelo: cortes, reação, documentário, charada, anúncio.'], ['✂️', 'Cortes automáticos', 'Uma live ou vídeo longo vira vários cortes curtos, cada um com gancho próprio.'], ['💬', 'Legenda e ritmo', 'Legenda sincronizada, trilha e transições no tempo da fala. Nada de vídeo parado.']], 300)}
      <div class="d-vipzona v-real sobe" style="animation-delay:.7s;margin-top:40px">${ouro()}<div class="v-fundo">${fr}</div>${vipCard('VIP · EDIÇÃO PRO', 'Estúdio de Edição', 'O mesmo editor que produz os vídeos do meu canal e os criativos dos meus clientes. Você escolhe o modelo, ele entrega o vídeo pronto para postar, no formato de cada rede.', ['19 modelos de edição testados em vídeo real', 'Cortes, legenda e trilha sem abrir CapCut', 'Do bruto ao agendado no mesmo fluxo'])}</div></div>`;
    else if (k === 'x1') sec.innerHTML = `<div class="d-wrap">${hero('X1 · FECHAMENTO', 'Para aquele cliente difícil de fechar', 'Cole o que o cliente disse. O X1 lê a temperatura dele, encontra a trava real (preço, medo, "vou pensar", outro decisor) e te entrega 2 respostas prontas, com o porquê de cada uma funcionar.')}
      ${cartoes([['🌡️', 'Lê o cliente', 'Temperatura, potencial e em que etapa da compra ele está.'], ['🔓', 'Acha a trava real', 'O que ele fala quase nunca é o que trava. O X1 mostra o que é.'], ['💬', '2 respostas prontas', 'Curtas, naturais e com a psicologia por trás explicada.']], 300)}
      <div class="x1-teste sobe" style="animation-delay:.7s"><div class="x1-faixa">◆ TESTE GRÁTIS · 5 USOS ◆ depois disso, só no VIP</div>${fr}</div></div>`;
    else sec.innerHTML = fr;
  } }
  else render(b.dataset.aba);
  location.hash = b.dataset.aba;
});
$('#abrirCyberdeck').onclick = () => aviso('Cyberdeck: disponível na versão completa.');
document.querySelector('nav a.fora').onclick = e => { e.preventDefault(); aviso('Escritório 3D: disponível na versão completa.'); };
{ const b = location.hash && document.querySelector(`nav button[data-aba="${location.hash.slice(1)}"]`); (b || document.querySelector('nav button[data-aba="mapa"]')).click(); }
setInterval(() => { const d = new Date(); $('#relogioBrain').innerHTML = `<span>ONLINE</span><b>${d.toLocaleDateString('pt-BR')} ${d.toLocaleTimeString('pt-BR')}</b>`; }, 1000);
})();
