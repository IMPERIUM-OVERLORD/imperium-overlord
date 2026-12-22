/* 20/12/2026: aba PROSPECÇÃO do IMPERIUM (ideia do sócio, áudios de 20/12 01:53 e 01:57).
   Editais abertos do segmento (ex.: conservação predial em SP) viram a isca: cada empresa da região recebe pelo
   WhatsApp o pacote de licitações que ela não sabia que existia. Meta: ~100 contatos/dia por estado → 5 a 7 clientes.
   Dados em localStorage 'imperium.v2.state' → chave "prospeccao" (lê o estado atual antes de cada gravação: não
   atropela as outras abas). Envio manual, 1 clique por empresa (wa.me): disparo automático em massa bane o número. */
(() => {
  const KEY = 'imperium.v2.state';
  const $ = (s, r = document) => r.querySelector(s);
  const view = $('#view-prospeccao');
  if (!view) return;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const brl = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const mi = v => v >= 1e6 ? 'R$ ' + (v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mi' : brl(v);
  // data LOCAL (Brasil): toISOString() é UTC e virava o dia às 21h (20/12/2026)
  const diaLocal = ms => new Date(ms - new Date(ms).getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const hoje = () => diaLocal(Date.now());
  const addDias = n => diaLocal(Date.now() + n * 864e5);
  const dtBR = d => d ? String(d).slice(0, 10).split('-').reverse().join('/') : '—';
  const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const uid = () => 'ld_' + Math.random().toString(36).slice(2, 8);
  const STATUS = ['Novo', 'Contatado', 'Respondeu', 'Interessado', 'Cliente', 'Sem interesse'];
  const UFS = 'AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');
  const MSG = `{saudacao} Aqui é da IMPERIUM, assessoria em licitações.
Encontramos {n} licitações abertas de {segmento} em {uf}, somando {valor}, com propostas até {prazo}. Algumas:
{lista}
A {empresa} já atende esse tipo de serviço: quer que a gente monte as propostas e acompanhe tudo para vocês?
(Se não quiser receber, é só responder SAIR.)`;
  const CFG0 = { meta: 100, segmento: 'conservação predial', palavras: 'limpeza, conservação, asseio, predial, zeladoria, facilities', uf: 'SP', cidade: '', mensagem: MSG };

  const exemplo = () => ({
    exemplo: true, config: { ...CFG0 },
    editais: [
      ['PREFEITURA DE VALE ALTO', 'Vale Alto', 'Limpeza, asseio e conservação predial das unidades escolares', 1240000, 11],
      ['CÂMARA MUNICIPAL DE SERRA AZUL', 'Serra Azul', 'Serviços continuados de limpeza e conservação predial', 386000, 9],
      ['SAAE DE RIO CLARO DO SUL', 'Rio Claro do Sul', 'Conservação e zeladoria das estações de tratamento', 512000, 14],
      ['FUNDAÇÃO DE SAÚDE DE PORTO NOVO', 'Porto Novo', 'Limpeza hospitalar e asseio das unidades básicas', 2150000, 18],
      ['PREFEITURA DE MONTE ALEGRE', 'Monte Alegre', 'Limpeza predial com fornecimento de materiais (SRP)', 690000, 7],
      ['TRIBUNAL REGIONAL · FÓRUM DE VALE ALTO', 'Vale Alto', 'Facilities: limpeza, copeiragem e conservação', 940000, 21],
      ['INSTITUTO DE PREVIDÊNCIA DE SANTA LUZIA', 'Santa Luzia', 'Asseio e conservação da sede administrativa', 214000, 12]
    ].map(([orgao, municipio, objeto, valor, d], i) => ({ pncpId: 'ex-p' + i, orgao, municipio, uf: 'SP', objeto, valor, abertura: addDias(d), link: '#' })),
    leads: [
      { razao: 'Conserva Vale Serviços Ltda', cnpj: '12.345.678/0001-10', cidade: 'Vale Alto', uf: 'SP', whatsapp: '(11) 99876-1001', contato: 'Marcos', status: 'Interessado', ultimoContato: addDias(-1) },
      { razao: 'Brilho Total Facilities', cnpj: '23.456.789/0001-20', cidade: 'Serra Azul', uf: 'SP', whatsapp: '(11) 99876-1002', contato: 'Renata', status: 'Respondeu', ultimoContato: addDias(-1) },
      { razao: 'Limpa Já Terceirização', cnpj: '34.567.890/0001-30', cidade: 'Vale Alto', uf: 'SP', whatsapp: '(11) 99876-1003', contato: '', status: 'Contatado', ultimoContato: hoje() },
      { razao: 'Asseio Paulista Ltda', cnpj: '45.678.901/0001-40', cidade: 'Monte Alegre', uf: 'SP', whatsapp: '(19) 99876-1004', contato: 'Paulo', status: 'Novo', ultimoContato: '' },
      { razao: 'Zeladoria Santa Luzia ME', cnpj: '56.789.012/0001-50', cidade: 'Santa Luzia', uf: 'SP', whatsapp: '(19) 99876-1005', contato: '', status: 'Novo', ultimoContato: '' }
    ].map(l => ({ id: uid(), segmento: 'conservação predial', obs: '', ...l })),
    contatos: { [hoje()]: 1 }
  });
  const vazio = () => ({ config: { ...CFG0 }, editais: [], leads: [], contatos: {} });

  const ler = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } };
  const base = s => { const p = s.prospeccao; if (p && typeof p === 'object') return { ...vazio(), ...p, config: { ...CFG0, ...(p.config || {}) } }; return s.semExemplos ? vazio() : exemplo(); };
  let P = base(ler());
  const UI = { filtro: '', leadSel: null, busca: '' };
  function mudar(fn) {                       // lê → muda → grava (nunca com cópia velha)
    const s = ler(), p = base(s);
    fn(p); delete p.exemplo;
    s.prospeccao = p;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { toast('Não consegui salvar (armazenamento cheio?).'); }
    P = p; render();
  }
  function toast(msg) { const w = $('#toast-wrap'); if (!w) return; const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg; w.appendChild(d); setTimeout(() => d.remove(), 4000); }

  // isca de cada empresa: editais do estado dela (os da cidade dela primeiro)
  const isca = l => {
    const lista = P.editais.filter(e => !l || !l.uf || !e.uf || e.uf === l.uf);
    return l && l.cidade ? [...lista].sort((a, b) => (norm(b.municipio) === norm(l.cidade)) - (norm(a.municipio) === norm(l.cidade))) : lista;
  };
  function mensagem(l) {
    const ed = isca(l), tot = ed.reduce((s, e) => s + (+e.valor || 0), 0);
    const prazo = ed.map(e => String(e.abertura || '').slice(0, 10)).filter(Boolean).sort().pop();
    const lista = ed.slice(0, 3).map(e => `• ${e.municipio || e.orgao}: ${e.objeto.slice(0, 70)} (${mi(e.valor)})`).join('\n');
    const v = { saudacao: l.contato ? `Olá, ${l.contato}!` : 'Olá!', empresa: l.razao, contato: l.contato || '', cidade: l.cidade || '', uf: l.uf || P.config.uf, n: ed.length, valor: mi(tot), segmento: P.config.segmento, prazo: dtBR(prazo), lista };
    return P.config.mensagem.replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m);
  }
  const fone = w => { let d = String(w || '').replace(/\D/g, ''); if (d.length === 10 || d.length === 11) d = '55' + d; return d.length >= 12 ? d : ''; };

  function render() {
    const c = P.config, L = P.leads, n = st => L.filter(l => l.status === st).length;
    const hojeN = P.contatos[hoje()] || 0, contatados = L.filter(l => l.status !== 'Novo').length;
    const resp = L.filter(l => ['Respondeu', 'Interessado', 'Cliente'].includes(l.status)).length;
    const taxa = contatados ? Math.round(resp / contatados * 100) : 0, conv = contatados ? (n('Cliente') / contatados * 100) : 0;
    const totIsca = P.editais.reduce((s, e) => s + (+e.valor || 0), 0);
    const lista = UI.filtro ? L.filter(l => l.status === UI.filtro) : L;
    const sel = L.find(l => l.id === UI.leadSel) || L[0];
    const funil = STATUS.slice(0, 5).map((st, i) => { const q = i === 0 ? L.length : L.filter(l => STATUS.indexOf(l.status) >= i && l.status !== 'Sem interesse').length; return [st, q]; });
    const maxF = Math.max(1, ...funil.map(f => f[1]));
    view.innerHTML = `
      <div class="topo"><div><span class="frente">CAPTAÇÃO · EMPRESAS PRIVADAS</span><h1>PROSPECÇÃO DE EMPRESAS</h1>
        <p class="sub">Editais abertos do segmento viram a isca: cada empresa da região recebe o pacote de licitações que ela não sabia que existia.</p></div>
        <span class="badge-modo">${P.exemplo ? 'EXEMPLO · ' : ''}META ${c.meta} CONTATOS/DIA</span></div>
      <div class="kpis">
        <div class="kpi"><small>Empresas na base</small><b>${L.length}</b></div>
        <div class="kpi"><small>Contatadas hoje</small><b style="color:${hojeN >= c.meta ? 'var(--teal)' : 'var(--am)'}">${hojeN} <span class="mini">/ ${c.meta}</span></b><div class="auto"><i style="width:${Math.min(100, Math.round(hojeN / Math.max(1, c.meta) * 100))}%"></i></div></div>
        <div class="kpi"><small>Taxa de resposta</small><b>${taxa}%</b></div>
        <div class="kpi"><small>Interessadas</small><b style="color:var(--cy)">${n('Interessado')}</b></div>
        <div class="kpi"><small>Clientes fechados</small><b style="color:var(--teal)">${n('Cliente')}</b></div>
        <div class="kpi"><small>Editais na isca</small><b>${P.editais.length} <span class="mini">· ${mi(totIsca)}</span></b></div>
      </div>
      <div class="g21">
        <div class="caixa"><h2>1 · A ISCA: EDITAIS ABERTOS DO SEGMENTO (PNCP)</h2>
          <form id="f-isca" class="filtros">
            <label>Segmento (nome na mensagem)<input name="segmento" value="${esc(c.segmento)}" required></label>
            <label>Palavras do objeto (vírgula)<input name="palavras" value="${esc(c.palavras)}" required></label>
            <label>UF<select name="uf">${UFS.map(u => `<option ${u === c.uf ? 'selected' : ''}>${u}</option>`).join('')}</select></label>
            <label>Município (opcional)<input name="cidade" value="${esc(c.cidade)}" placeholder="Vale Alto"></label>
            <button type="submit">Buscar no PNCP</button>
          </form>
          <div class="mini" id="isca-status" style="margin:8px 0">${UI.busca || (P.editais.length ? `${P.editais.length} edital(is) · ${mi(totIsca)} · fonte: API oficial www.pncp.gov.br` : 'Nenhum edital na isca ainda: escolha o segmento e clique em <b>Buscar no PNCP</b>.')}</div>
          ${P.editais.length ? `<table><thead><tr><th>Órgão</th><th>Objeto</th><th>Estimado</th><th>Propostas até</th><th></th></tr></thead><tbody>${P.editais.slice(0, 12).map((e, i) => `<tr><td><b>${esc(e.orgao)}</b><br><span class="mini">${esc(e.municipio)} / ${esc(e.uf)}</span></td><td>${esc(e.objeto)}</td><td class="num">${brl(e.valor)}</td><td class="num">${dtBR(e.abertura)}</td><td class="num">${e.link && e.link !== '#' ? `<a href="${esc(e.link)}" target="_blank" rel="noopener" class="lnk">PNCP ↗</a>` : ''} <button type="button" class="x" data-del-ed="${i}" aria-label="Tirar da isca">✕</button></td></tr>`).join('')}</tbody></table>${P.editais.length > 12 ? `<p class="mini">+ ${P.editais.length - 12} na isca</p>` : ''}` : '<div class="vazio">Sem editais na isca.</div>'}
        </div>
        <div>
          <div class="caixa"><h2>FUNIL DA CAPTAÇÃO</h2>
            <div class="funil">${funil.map(([st, q]) => `<div class="f-et"><span>${st}</span><div class="f-bar" style="width:${q ? Math.max(8, Math.round(q / maxF * 100)) : 6}%">${q}</div><span class="num"></span><span class="mini"></span></div>`).join('')}</div>
            <p class="mini" style="margin:10px 0 0;line-height:1.7">Conversão real: <b>${conv.toFixed(1).replace('.', ',')}%</b> das contatadas viraram cliente · alvo do sócio: <b>5 a 7 por 100</b>.<br>No ritmo da meta (${c.meta}/dia), 1 semana útil ≈ <b>${Math.round(c.meta * 5 * 0.05)} a ${Math.round(c.meta * 5 * 0.07)}</b> clientes.</p>
          </div>
          <div class="caixa"><h2>META DIÁRIA</h2><form id="f-meta" style="display:flex;gap:8px;align-items:end"><label style="flex:1">Contatos por dia<input name="meta" type="number" min="1" max="1000" value="${c.meta}"></label><button class="leve sm">Salvar</button></form></div>
        </div>
      </div>
      <div class="g21">
        <div class="caixa"><h2>3 · AS EMPRESAS <span class="mini" style="font-weight:600">(${L.length})</span></h2>
          <div class="subabas" role="group" aria-label="Filtrar por situação"><button type="button" data-filtro="" class="${UI.filtro === '' ? 'on' : ''}">Todas</button>${STATUS.map(st => `<button type="button" data-filtro="${st}" class="${UI.filtro === st ? 'on' : ''}">${st} · ${n(st)}</button>`).join('')}</div>
          <form id="f-lead" class="filtros">
            <label>Razão social<input name="razao" required placeholder="Conserva Ltda"></label>
            <label>CNPJ<input name="cnpj" placeholder="00.000.000/0001-00"></label>
            <label>Cidade<input name="cidade" placeholder="Vale Alto"></label>
            <label>UF<select name="uf">${UFS.map(u => `<option ${u === c.uf ? 'selected' : ''}>${u}</option>`).join('')}</select></label>
            <label>WhatsApp<input name="whatsapp" placeholder="(11) 99999-0000"></label>
            <label>Contato<input name="contato" placeholder="Nome"></label>
            <button class="ok">+ Empresa</button>
          </form>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 12px"><button type="button" class="leve sm" id="btnImpLeads" title="CSV (Casa dos Dados, Receita, planilha) ou JSON">⬆ Importar lista (CSV/JSON)</button><button type="button" class="leve sm" id="btnExpLeads">⬇ Exportar CSV</button><input type="file" id="arqLeads" accept=".csv,.txt,.json,text/csv,application/json" hidden></div>
          ${lista.length ? `<table><thead><tr><th>Empresa</th><th>Cidade</th><th>WhatsApp</th><th>Situação</th><th>Último contato</th><th>Ações</th></tr></thead><tbody>${lista.map(l => `<tr class="${sel && l.id === sel.id ? 'on' : ''}"><td><a href="#" class="lnk" data-ver="${l.id}"><b>${esc(l.razao)}</b></a><br><span class="mini">${esc(l.cnpj || '')}${l.contato ? ' · ' + esc(l.contato) : ''}</span></td><td>${esc(l.cidade || '—')} / ${esc(l.uf || '—')}</td><td class="num">${esc(l.whatsapp || '—')}</td><td><select data-st="${l.id}" aria-label="Situação de ${esc(l.razao)}">${STATUS.map(st => `<option ${st === l.status ? 'selected' : ''}>${st}</option>`).join('')}</select></td><td class="num">${dtBR(l.ultimoContato)}</td><td class="num" style="white-space:nowrap">${fone(l.whatsapp) ? `<button type="button" class="ok sm" data-wa="${l.id}">WhatsApp ↗</button>` : '<span class="mini">sem número</span>'}${l.status === 'Cliente' ? ` <button type="button" class="sm" data-cli="${l.id}" title="Leva os editais da isca para a aba Editais, com o nome do cliente">→ Editais</button>` : ''} <button type="button" class="x" data-del="${l.id}" aria-label="Excluir ${esc(l.razao)}">✕</button></td></tr>`).join('')}</tbody></table>`
            : `<div class="vazio">${L.length ? 'Nenhuma empresa nessa situação.' : 'Nenhuma empresa cadastrada ainda. Adicione acima ou importe a lista (CSV com razão social, cidade, UF e WhatsApp).'}</div>`}
        </div>
        <div class="caixa"><h2>2 · A MENSAGEM</h2>
          <label>Modelo (variáveis: {saudacao} {empresa} {contato} {cidade} {uf} {n} {valor} {segmento} {prazo} {lista})<textarea id="msgModelo" rows="8" style="width:100%;resize:vertical">${esc(c.mensagem)}</textarea></label>
          <div style="display:flex;gap:8px;margin:8px 0 12px"><button type="button" class="leve sm" id="btnSalvarMsg">Salvar modelo</button><button type="button" class="leve sm" id="btnMsgPadrao">Voltar ao padrão</button></div>
          <h2>PRÉVIA${sel ? ' · ' + esc(sel.razao) : ''}</h2>
          <div class="previa-msg">${sel ? esc(mensagem(sel)) : '<span class="mini">Cadastre uma empresa para ver a mensagem montada.</span>'}</div>
          <p class="mini" style="margin-top:10px;line-height:1.6">Envio manual, 1 clique por empresa: disparo automático em massa bane o número no WhatsApp. Contato B2B com opção de sair (LGPD).</p>
        </div>
      </div>`;
  }

  // CSV simples (aspas, ; ou ,), cabeçalho reconhecido pelo nome
  function lerCSV(txt) {
    const linhas = txt.replace(/^\uFEFF/, '').split(/\r?\n/).filter(x => x.trim());
    if (!linhas.length) return [];
    const sep = (linhas[0].match(/;/g) || []).length >= (linhas[0].match(/,/g) || []).length ? ';' : ',';
    const campos = l => { const r = []; let cur = '', q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; } else if (ch === '"') q = true; else if (ch === sep) { r.push(cur); cur = ''; } else cur += ch; } r.push(cur); return r.map(x => x.trim()); };
    const MAPA = { razao: /^(razao|razao social|empresa|nome|nome empresarial|nome fantasia)$/, cnpj: /^cnpj/, cidade: /^(cidade|municipio)/, uf: /^(uf|estado)$/, whatsapp: /^(whatsapp|whats|telefone|celular|fone|tel|telefone 1)$/, contato: /^(contato|responsavel|socio)/, segmento: /^(segmento|cnae|atividade)/, obs: /^(obs|observacao)/ };
    const cab = campos(linhas[0]).map(h => Object.keys(MAPA).find(k => MAPA[k].test(norm(h))) || null);
    if (!cab.includes('razao')) throw new Error('o CSV precisa de uma coluna "razão social" (ou "empresa"/"nome")');
    return linhas.slice(1).map(l => { const v = campos(l), o = {}; cab.forEach((k, i) => { if (k && v[i]) o[k] = v[i]; }); return o; }).filter(o => o.razao);
  }

  // eventos (delegados na view: sobrevivem a cada redesenho)
  view.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f));
    if (f.id === 'f-lead') {
      mudar(p => p.leads.unshift({ id: uid(), razao: d.razao.trim(), cnpj: d.cnpj.trim(), cidade: d.cidade.trim(), uf: d.uf, whatsapp: d.whatsapp.trim(), contato: d.contato.trim(), segmento: p.config.segmento, status: 'Novo', ultimoContato: '', obs: '' }));
      toast('Empresa adicionada.'); $('#f-lead [name=razao]')?.focus();
    } else if (f.id === 'f-meta') {
      mudar(p => { p.config.meta = Math.max(1, Math.round(+d.meta || 100)); }); toast('Meta diária salva.');
    } else if (f.id === 'f-isca') {
      const palavras = d.palavras.split(',').map(x => norm(x.trim())).filter(Boolean);
      mudar(p => Object.assign(p.config, { segmento: d.segmento.trim(), palavras: d.palavras, uf: d.uf, cidade: d.cidade.trim() }));
      const st = () => $('#isca-status'), achados = [], API = 'https://www.pncp.gov.br/api/consulta/v1/contratacoes/proposta';
      let totP = 1;
      for (let pag = 1; pag <= 8 && pag <= totP; pag++) {
        UI.busca = `Buscando no PNCP (www.pncp.gov.br)… página ${pag}${totP > 1 ? ' de ' + Math.min(8, totP) : ''} · ${achados.length} achado(s)`; if (st()) st().textContent = UI.busca;
        try {
          const r = await fetch(`${API}?${new URLSearchParams({ dataFinal: addDias(60).replaceAll('-', ''), pagina: pag, tamanhoPagina: 50, uf: d.uf })}`);
          if (r.status === 204) break; if (!r.ok) throw new Error('HTTP ' + r.status);
          const j = await r.json(); totP = j.totalPaginas || 1;
          for (const x of (j.data || [])) {
            const o = x.orgaoEntidade || {}, u = x.unidadeOrgao || {}, txt = norm(x.objetoCompra);
            if (!palavras.some(w => txt.includes(w))) continue;
            if (d.cidade && !norm(u.municipioNome).includes(norm(d.cidade))) continue;
            achados.push({ pncpId: `${o.cnpj}-${x.anoCompra}-${x.sequencialCompra}`, orgao: o.razaoSocial || 'Órgão', municipio: u.municipioNome || '', uf: u.ufSigla || d.uf, objeto: x.objetoCompra || '', valor: +x.valorTotalEstimado || 0, abertura: x.dataEncerramentoProposta || '', link: `https://www.pncp.gov.br/app/editais/${o.cnpj}/${x.anoCompra}/${x.sequencialCompra}` });
          }
        } catch (err) { UI.busca = ''; if (st()) st().textContent = /fetch/i.test(err.message) ? 'O PNCP não respondeu agora (fora do ar ou em manutenção). A isca atual foi mantida: tente de novo em alguns minutos.' : `Erro ao consultar o PNCP (${err.message}). A isca atual foi mantida.`; return; }
      }
      UI.busca = '';
      mudar(p => { p.editais = achados.sort((a, b) => b.valor - a.valor).slice(0, 40); });
      toast(achados.length ? `${achados.length} edital(is) de ${d.segmento} em ${d.uf} na isca.` : 'Nenhum edital com essas palavras agora. Tente outras palavras ou outra UF.');
    }
  });
  view.addEventListener('change', e => {
    const s = e.target.closest('[data-st]');
    if (s) mudar(p => { const l = p.leads.find(x => x.id === s.dataset.st); if (l) { l.status = s.value; if (s.value !== 'Novo' && !l.ultimoContato) l.ultimoContato = hoje(); } });
  });
  view.addEventListener('click', e => {
    const b = e.target.closest('button,a[data-ver]'); if (!b) return;
    if (b.tagName === 'A') e.preventDefault();
    const d = b.dataset;
    if ('filtro' in d) { UI.filtro = d.filtro; render(); }
    else if (d.ver) { UI.leadSel = d.ver; render(); }
    else if (d.del) mudar(p => { p.leads = p.leads.filter(l => l.id !== d.del); });
    else if (d.delEd) mudar(p => { p.editais.splice(+d.delEd, 1); });
    else if (d.wa) {
      const l = P.leads.find(x => x.id === d.wa); if (!l) return;
      window.open(`https://wa.me/${fone(l.whatsapp)}?text=${encodeURIComponent(mensagem(l))}`, '_blank', 'noopener');
      UI.leadSel = l.id;
      mudar(p => { const x = p.leads.find(y => y.id === l.id); if (!x) return; if (x.status === 'Novo') { x.status = 'Contatado'; p.contatos[hoje()] = (p.contatos[hoje()] || 0) + 1; } x.ultimoContato = hoje(); Object.keys(p.contatos).filter(k => k < addDias(-30)).forEach(k => delete p.contatos[k]); });
    }
    else if (d.cli) {
      const l = P.leads.find(x => x.id === d.cli), ed = isca(l); if (!l) return;
      if (!ed.length) return toast('A isca está vazia: busque os editais primeiro.');
      const s = ler(); if (!Array.isArray(s.editais)) { toast('A aba Editais ainda mostra os exemplos de fábrica: use "Começar do zero" ou importe seus dados antes.'); return; }
      let novos = 0;
      ed.forEach(e => { if (s.editais.some(x => x.pncpId === e.pncpId && x.cliente === l.razao)) return; novos++; s.editais.unshift({ id: 'ed_' + Math.random().toString(36).slice(2, 8), pncpId: e.pncpId, cliente: l.razao, orgao: `${e.orgao} / ${e.uf}`, objeto: `[${l.razao}] ${e.objeto}`, modalidade: 'Pregão Eletrônico', srp: false, meEpp: false, valor: +e.valor || 0, abertura: String(e.abertura || addDias(10)).slice(0, 10), fase: 'triagem', decisao: 'Pendente', motivo: '', scores: { obj: 24, hab: 18, log: 14, fin: 10, comp: 6 }, checklist: [{ txt: 'Objeto compatível com o cliente', st: 'ok' }, { txt: 'Atestado técnico do cliente', st: 'at' }, { txt: 'Certidões do cliente', st: 'at' }], riscos: [] }); });
      localStorage.setItem(KEY, JSON.stringify(s)); P = base(s); render();
      toast(novos ? `${novos} edital(is) de ${l.razao} na Triagem da aba Editais.` : 'Esses editais já estão na aba Editais.');
    }
    else if (b.id === 'btnSalvarMsg') { const v = $('#msgModelo').value; mudar(p => { p.config.mensagem = v; }); toast('Modelo salvo.'); }
    else if (b.id === 'btnMsgPadrao') { mudar(p => { p.config.mensagem = MSG; }); toast('Modelo padrão de volta.'); }
    else if (b.id === 'btnImpLeads') { const a = $('#arqLeads'); a.value = ''; a.click(); }
    else if (b.id === 'btnExpLeads') {
      const col = ['razao', 'cnpj', 'cidade', 'uf', 'whatsapp', 'contato', 'segmento', 'status', 'ultimoContato', 'obs'];
      const csv = '\uFEFF' + [col.join(';'), ...P.leads.map(l => col.map(k => `"${String(l[k] ?? '').replace(/"/g, '""')}"`).join(';'))].join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = `imperium-prospeccao-${hoje()}.csv`; document.body.appendChild(a); a.click(); a.remove();
      toast(`${P.leads.length} empresa(s) exportada(s).`);
    }
  });
  view.addEventListener('change', async e => {
    if (e.target.id !== 'arqLeads') return;
    const f = e.target.files[0]; if (!f) return;
    let novos;
    try {
      const txt = await f.text();
      if (/\.json$/i.test(f.name) || /^\s*[[{]/.test(txt)) { const j = JSON.parse(txt); novos = Array.isArray(j) ? j : (j.prospeccao ? j.prospeccao.leads : j.leads) || []; }
      else novos = lerCSV(txt);
      if (!Array.isArray(novos)) throw new Error('lista de empresas não encontrada');
      novos = novos.filter(o => o && typeof o === 'object' && String(o.razao || '').trim());
      if (!novos.length) throw new Error('nenhuma linha com razão social');
    } catch (err) { toast('Lista recusada: ' + err.message + '. Nada foi alterado.'); return; }
    let add = 0;
    mudar(p => { const ja = new Set(p.leads.map(l => (l.cnpj || '').replace(/\D/g, '') || norm(l.razao))); novos.forEach(o => { const k = String(o.cnpj || '').replace(/\D/g, '') || norm(o.razao); if (ja.has(k)) return; ja.add(k); add++; p.leads.push({ id: uid(), razao: String(o.razao).trim(), cnpj: String(o.cnpj || ''), cidade: String(o.cidade || ''), uf: String(o.uf || p.config.uf).toUpperCase().slice(0, 2), whatsapp: String(o.whatsapp || ''), contato: String(o.contato || ''), segmento: String(o.segmento || p.config.segmento), status: STATUS.includes(o.status) ? o.status : 'Novo', ultimoContato: String(o.ultimoContato || ''), obs: String(o.obs || '') }); }); });
    toast(`${add} empresa(s) importada(s)${novos.length - add ? `, ${novos.length - add} repetida(s) ignorada(s)` : ''}.`);
  });
  // outra aba gravou: relê e redesenha (o imperium-refino.js adia se esta aba estiver escondida)
  addEventListener('storage', e => { if (e.key === KEY) { P = base(ler()); render(); } });
  render();
})();
