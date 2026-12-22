/* 20/12/2026: refino do IMPERIUM (arquivo próprio: o integrar_v2.py não sobrescreve, só referencia).
   Roda em 2 lugares:
   · CASCA (index.html): pré-carrega as abas no tempo ocioso e avisa a aba que ficou visível.
   · ABA (pg-*.html, carregado ANTES do motor): adia o redesenho de aba escondida, preserva foco/cursor/rolagem
     quando a tela é redesenhada, anima a entrada (só ao abrir/trocar de aba), deixa o modal das Regras
     acessível no teclado e, na Empresa, põe "Importar dados (JSON)" e "Começar do zero" (backup automático antes). */
(() => {
  const KEY = 'imperium.v2.state', SEL = 'imperium.v2.sel', RECARREGA = 'imperium.v2.recarregar', BACKUPS = 'imperium.v2.backups';
  const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ehAba = /\/pg-[a-z]+\.html/.test(location.pathname);

  /* ════════════ CASCA ════════════ */
  if (!ehAba) {
    const PAGINAS = { edital:'pg-edital.html', readequada:'pg-readequada.html', exequibilidade:'pg-exequibilidade.html', documentos:'pg-documentos.html', garimpo:'pg-garimpo.html', autonomia:'pg-empresa.html', search:'pg-search.html', prospeccao:'pg-prospeccao.html', dinheiro:'pg-editais.html', fornecedores:'pg-fornecedores.html', dropshipping:'pg-propostas.html', comercial:'pg-comercial.html', marketing:'pg-contratos.html', financeiro:'pg-financeiro.html' };
    // aba que ficou visível: redesenha o que ficou pendente e toca a entrada
    const avisar = k => { const f = document.querySelector(`#aba-${k} iframe`); try { f && f.contentWindow.__impMostrar && f.contentWindow.__impMostrar(); } catch (e) {} };
    // Arquiteto (mapa.html) fica carregado: pausa o 3D quando sai de vista, retoma ao voltar
    const mapa = k => { const f = document.getElementById('mapaFrame'); try { f && f.dataset.on === '1' && f.contentWindow.postMessage(k === 'mapa' ? 'imp-volta' : 'imp-pausa', location.origin); } catch (e) {} };
    document.querySelectorAll('nav.abas button[data-aba]').forEach(b => b.addEventListener('click', () => { avisar(b.dataset.aba); mapa(b.dataset.aba); }));
    // pré-carga: uma aba por vez, só quando o navegador está ocioso (o demo.js não recria iframe que já existe)
    const fila = Object.keys(PAGINAS);
    const ocioso = window.requestIdleCallback || (fn => setTimeout(fn, 300));
    const proxima = () => {
      const k = fila.shift(); if (!k) return;
      const sec = document.getElementById('aba-' + k);
      if (!sec || sec.querySelector('iframe')) return proxima();
      sec.innerHTML = `<iframe class="real" src="${PAGINAS[k]}" title="${k}"></iframe>`;
      sec.querySelector('iframe').addEventListener('load', () => ocioso(proxima, { timeout: 2500 }), { once: true });
    };
    const poupar = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    if (!poupar) addEventListener('load', () => setTimeout(() => ocioso(proxima, { timeout: 4000 }), 1200), { once: true });
    return;
  }

  /* ════════════ ABA ════════════ */
  const escondida = () => { try { return !!frameElement && !frameElement.getClientRects().length; } catch (e) { return false; } };
  let pendente = null, recarregar = false, externo = false;

  // 1. Redesenho: o motor redesenha a aba inteira a cada gravação em qualquer aba. Aba escondida guarda
  //    só o último pedido e redesenha quando aparecer; várias gravações seguidas viram um redesenho só.
  const addOriginal = window.addEventListener.bind(window);
  const deFora = (fn, e) => { externo = true; try { fn.call(window, e); } finally { externo = false; } };
  window.addEventListener = function (tipo, fn, op) {
    if (tipo !== 'storage' || typeof fn !== 'function') return addOriginal(tipo, fn, op);
    let quadro = 0;
    return addOriginal('storage', e => {
      if (e.key !== KEY && e.key !== SEL) return fn.call(window, e);
      if (escondida()) { pendente = () => deFora(fn, e); return; }
      cancelAnimationFrame(quadro); quadro = requestAnimationFrame(() => deFora(fn, e));
    }, op);
  };
  // dados trocados por inteiro (Importar / Começar do zero / Reset Demo): recarrega a aba para zerar seleção e cache
  const semEx = v => { try { return !!(JSON.parse(v || 'null') || {}).semExemplos; } catch (e) { return false; } };
  addOriginal('storage', e => {
    if (e.key !== RECARREGA && !(e.key === KEY && semEx(e.oldValue) !== semEx(e.newValue))) return;
    if (escondida()) recarregar = true; else location.reload();
  });

  // 1b. Redesenho sem perder foco, cursor nem rolagem: o motor troca o innerHTML da view inteira a cada clique
  //     ou gravação; aqui a view guarda o campo focado (e o texto ainda não salvo, se a troca veio de outra aba).
  const view = document.querySelector('[id^="view-"]');
  const FOCAVEL = 'input,select,textarea,button,[tabindex]';
  if (view) {
    const nativo = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    const chaveDe = el => {
      if (el.id) return '#' + CSS.escape(el.id);
      const a = [...el.attributes].filter(x => x.name === 'name' || x.name.startsWith('data-')).map(x => `[${x.name}="${CSS.escape(x.value)}"]`).join('');
      return a ? el.tagName.toLowerCase() + a : null;
    };
    Object.defineProperty(view, 'innerHTML', {
      configurable: true,
      get() { return nativo.get.call(this); },
      set(html) {
        const ae = document.activeElement;
        let foco = null;
        if (ae && ae !== view && view.contains(ae)) {
          let ss = null, se = null; try { ss = ae.selectionStart; se = ae.selectionEnd; } catch (e) {}
          foco = { k: chaveDe(ae), i: [...view.querySelectorAll(FOCAVEL)].indexOf(ae), v: ae.value, sujo: 'defaultValue' in ae && ae.value !== ae.defaultValue, ss, se };
        }
        const topo = view.scrollTop, esq = view.scrollLeft;
        const rolados = [...view.querySelectorAll('*')].map((el, i) => (el.scrollTop || el.scrollLeft) ? [i, el.scrollTop, el.scrollLeft] : null).filter(Boolean);
        nativo.set.call(this, html);
        view.scrollTop = topo; view.scrollLeft = esq;
        if (rolados.length) { const t = view.querySelectorAll('*'); rolados.forEach(([i, y, x]) => { if (t[i]) { t[i].scrollTop = y; t[i].scrollLeft = x; } }); }
        if (!foco) return;
        let el = null;
        try { el = foco.k && view.querySelector(foco.k); } catch (e) {}
        if (!el && foco.i >= 0) el = view.querySelectorAll(FOCAVEL)[foco.i];
        if (!el) return;
        if (externo && foco.sujo && 'value' in el) el.value = foco.v;   // texto digitado e não salvo não some
        el.focus({ preventScroll: true });
        try { if (foco.ss != null && el.setSelectionRange) el.setSelectionRange(foco.ss, foco.se); } catch (e) {}
      }
    });
  }

  // 2. Entrada: blocos sobem escalonados, KPIs contam, barras crescem. Só na abertura / ao aparecer,
  //    nunca a cada redesenho (o motor troca o HTML a cada clique).
  const NUM = /-?\d{1,3}(?:\.\d{3})+(?:,\d+)?|-?\d+(?:,\d+)?/;
  function contar(el) {
    const tn = [...el.childNodes].find(n => n.nodeType === 3 && NUM.test(n.nodeValue));
    if (!tn) return;
    const txt = tn.nodeValue, m = txt.match(NUM), bruto = m[0];
    const casas = (bruto.split(',')[1] || '').length, agrupa = bruto.includes('.');
    const alvo = parseFloat(bruto.replace(/\./g, '').replace(',', '.'));
    if (!isFinite(alvo) || Math.abs(alvo) < 2) return;
    const fmt = v => v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas, useGrouping: agrupa });
    const ini = performance.now(), dur = 900, antes = txt.slice(0, m.index), depois = txt.slice(m.index + bruto.length);
    (function passo(t) {
      if (!tn.isConnected) return;
      const k = Math.min(1, (t - ini) / dur), e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
      tn.nodeValue = antes + fmt(alvo * e) + depois;
      if (k < 1) requestAnimationFrame(passo); else tn.nodeValue = txt;
    })(ini);
  }
  function entrada() {
    if (!view || calmo()) return;
    const marca = (el, cls, i) => { el.classList.remove(cls); void el.offsetWidth; el.style.setProperty('--i', i); el.classList.add(cls); el.addEventListener('animationend', () => el.classList.remove(cls), { once: true }); };
    let i = 0;
    [...view.children].forEach(el => marca(el, 'ent', i++));
    view.querySelectorAll('.kpis > .kpi').forEach((el, j) => marca(el, 'ent', 1 + j));
    view.querySelectorAll('tbody tr').forEach((el, j) => { if (j < 14) marca(el, 'ent-tr', j); });
    view.querySelectorAll('.auto > i, .barra > i, .f-bar, .perda i').forEach((el, j) => { if (j < 40) marca(el, 'ent-barra', j % 12); });
    view.querySelectorAll('.kpi b, .kpi .num, .big').forEach(contar);
  }
  window.__impMostrar = () => {
    if (recarregar) return location.reload();
    if (pendente) { const p = pendente; pendente = null; p(); }
    entrada();
  };
  addOriginal('DOMContentLoaded', () => { if (!escondida()) entrada(); });

  // utilidades de diálogo (sem confirm()/alert() do navegador): foco preso dentro, Esc fecha, foco volta ao acionador
  const prenderFoco = (caixa, e) => {
    if (e.key !== 'Tab') return;
    const f = [...caixa.querySelectorAll('input,select,textarea,button')].filter(x => !x.disabled && x.offsetParent);
    if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  function dialogo(titulo, texto, botoes) {
    return new Promise(ok => {
      const volta = document.activeElement;
      const m = document.createElement('div');
      m.id = 'imp-confirma';
      m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="imp-conf-t"><h2 id="imp-conf-t">${titulo}</h2><div class="sub">${texto}</div><div class="imp-bts">${botoes.map((b, i) => `<button class="${b.cls || 'leve'}" data-r="${i}" type="button">${b.txt}</button>`).join('')}</div></div>`;
      document.body.appendChild(m);
      requestAnimationFrame(() => m.classList.add('on'));
      const fim = r => { m.classList.remove('on'); setTimeout(() => m.remove(), 260); removeEventListener('keydown', tecla, true); try { volta && volta.isConnected && volta.focus({ preventScroll: true }); } catch (e) {} ok(r); };
      const tecla = e => { if (e.key === 'Escape') { e.stopPropagation(); fim(-1); } else prenderFoco(m, e); };
      addOriginal('keydown', tecla, true);
      m.onclick = e => { const b = e.target.closest('[data-r]'); if (b) fim(+b.dataset.r); else if (e.target === m) fim(-1); };
      m.querySelector(`[data-r="${botoes.length - 1}"]`).focus();
    });
  }
  const confirmar = async (titulo, texto, botao) => (await dialogo(titulo, texto, [{ txt: 'Cancelar' }, { txt: botao.txt, cls: botao.perigo ? 'perigo' : 'ok' }])) === 1;
  const avisar = (titulo, texto) => dialogo(titulo, texto, [{ txt: 'Entendi', cls: 'ok' }]);

  // 3. Modal das Regras do Arquiteto: Esc e clique fora fecham, Tab fica dentro, foco volta a quem abriu
  addOriginal('DOMContentLoaded', () => {
    const m = document.getElementById('modal-regras'); if (!m) return;
    let volta = null, voltaId = '';
    new MutationObserver(() => {
      if (m.classList.contains('on')) {
        if (volta) return;
        volta = document.activeElement; voltaId = (volta && volta.id) || '';
        const f = m.querySelector('input,select'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 40);
      } else if (volta) {
        const alvo = volta.isConnected ? volta : (voltaId && document.getElementById(voltaId));
        try { alvo && alvo.focus({ preventScroll: true }); } catch (e) {}
        volta = null;
      }
    }).observe(m, { attributes: true, attributeFilter: ['class'] });
    addOriginal('keydown', e => { if (!m.classList.contains('on')) return; if (e.key === 'Escape') m.classList.remove('on'); else prenderFoco(m, e); });
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('on'); });
    const caixa = m.querySelector('.modal-box'); if (caixa) caixa.setAttribute('aria-labelledby', (caixa.querySelector('h2') || {}).id || '');
  });

  // 4. Empresa: Importar dados (JSON) e Começar do zero
  // Esquema dos dados (o mesmo do dados-modelo.json): campos obrigatórios + valores padrão de cada lista
  const LISTAS = {
    editais:            [['orgao', 'objeto'], { pncpId: '', modalidade: 'Pregão Eletrônico', srp: false, meEpp: false, valor: 0, abertura: '', fase: 'triagem', decisao: 'Pendente', motivo: '', scores: {}, checklist: [], riscos: [] }],
    fornecedores:       [['razao'], { cnpj: '', seg: '', ufs: '', prazo: 5, cndVal: '', pont: 3, qual: 3, status: 'Em avaliação' }],
    cotacoes:           [['item'], { editalId: '', qtd: 1, ofertas: [] }],
    propostas:          [['titulo'], { editalId: '', orgao: '', empresaId: '1', etapa: 'Rascunho', estimadoOrgao: 0, prazoPagDias: 30, margemPlanejada: 16, itens: [], docs: [] }],
    documentos:         [['nome', 'emp'], { grupo: 'Fiscal', emissao: '', validade: '', obs: '' }],
    historicoComercial: [['orgao', 'resultado'], { objeto: '', nossoPreco: 0, precoVencedor: 0, vencedor: '', motivo: '', licao: '', desconto: -15 }],
    orgaosStats:        [['orgao'], { editaisAno: 0, ganhos: 0, pag: 'em dia' }],
    contratos:          [['numero', 'orgao', 'emp', 'valorTotal', 'fim'], { tipo: 'Contrato', objeto: '', valorConsumido: 0, inicio: '', reajuste: 'IPCA' }],
    faturas:            [['nf', 'emp', 'valor', 'vencimento'], { cliente: '', contrato: '', custoReal: 0, emissao: '', dataPag: '', pago: false }]
  };
  const BASE = {
    empresas: [['id', 'nome'], { cnpj: '', regime: 'Simples Nacional', enq: 'ME', teto: 4800000, fatAnual: 0 }],
    frentes:  [['nome', 'etapas'], { n: 0, aba: '', agente: '' }]
  };
  const LEAD = [['razao'], { cnpj: '', segmento: '', cidade: '', uf: '', whatsapp: '', contato: '', status: 'Novo', ultimoContato: '', obs: '' }];
  const VALORES = { fase: ['triagem', 'analise', 'vai', 'descartados'], decisao: ['Pendente', 'VAI', 'NÃO VAI', 'VAI COM IMPUGNAÇÃO'], etapa: ['Rascunho', 'Planilha', 'Revisão', 'Enviada', 'Disputa', 'Resultado'], resultado: ['Ganha', 'Perdida'], status: null, tipo: ['Contrato', 'Ata SRP'] };
  const DATAS = /^(abertura|cndVal|emissao|validade|inicio|fim|vencimento|dataPag|ultimoContato)$/;
  const IDS = /^(id|emp|empresaId|editalId|fornecedorId)$/;
  const CONFIG = ['margemMinima', 'corteAderencia', 'despesasAdm', 'custoCapitalMes', 'aliq1', 'aliq2', 'aliq3', 'metaMensal'];
  const semDoc = v => Array.isArray(v) ? v.map(semDoc) : (v && typeof v === 'object') ? Object.fromEntries(Object.entries(v).filter(([k]) => !k.startsWith('_')).map(([k, x]) => [k, semDoc(x)])) : v;
  const uid = p => p + '_' + Math.random().toString(36).slice(2, 8);

  // valida e completa uma lista; devolve [lista, erros]
  function validarLista(nome, lista, [obrig, padrao], erros) {
    if (!Array.isArray(lista)) { erros.push(`"${nome}" precisa ser uma lista [ ... ]`); return []; }
    return lista.map((it, i) => {
      const onde = `${nome}[${i + 1}]`;
      if (!it || typeof it !== 'object' || Array.isArray(it)) { erros.push(`${onde}: precisa ser um objeto { ... }`); return it; }
      const o = Object.assign(JSON.parse(JSON.stringify(padrao)), it);
      obrig.forEach(k => { if (o[k] == null || o[k] === '') erros.push(`${onde}: falta "${k}"`); });
      Object.entries(padrao).forEach(([k, pd]) => {
        const v = o[k];
        if (typeof pd === 'number' && typeof v !== 'number') { const n = Number(String(v).replace(',', '.')); if (v === '' || v == null || !isFinite(n)) erros.push(`${onde}: "${k}" precisa ser número (veio ${JSON.stringify(v)})`); else o[k] = n; }
        else if (typeof pd === 'boolean' && typeof v !== 'boolean') { if (v === 'true' || v === 'false') o[k] = v === 'true'; else erros.push(`${onde}: "${k}" precisa ser true ou false`); }
        else if (Array.isArray(pd) && !Array.isArray(v)) erros.push(`${onde}: "${k}" precisa ser uma lista`);
        else if (typeof pd === 'string' && v != null && typeof v !== 'string') o[k] = String(v);
      });
      ['valorTotal', 'valor'].forEach(k => { if (obrig.includes(k) && typeof o[k] !== 'number') { const n = Number(o[k]); if (isFinite(n) && o[k] !== '') o[k] = n; else erros.push(`${onde}: "${k}" precisa ser número`); } });
      Object.keys(o).forEach(k => {
        if (DATAS.test(k) && o[k] && !/^\d{4}-\d{2}-\d{2}/.test(o[k])) erros.push(`${onde}: "${k}" precisa ser data AAAA-MM-DD (veio "${o[k]}")`);
        if (IDS.test(k) && o[k] != null) o[k] = String(o[k]);
        if (VALORES[k] && !VALORES[k].includes(o[k])) erros.push(`${onde}: "${k}" aceita ${VALORES[k].join(' / ')} (veio "${o[k]}")`);
      });
      if (!o.id && nome !== 'frentes' && nome !== 'orgaosStats') o.id = uid(nome.slice(0, 3));
      if (nome === 'frentes' && Array.isArray(o.etapas) && (!o.etapas.length || o.etapas.some(x => !['A', 'S', 'T'].includes(x)))) erros.push(`${onde}: "etapas" aceita só "A", "S" ou "T" (ao menos uma)`);
      if (nome === 'propostas' && Array.isArray(o.itens)) o.itens = o.itens.map(x => ({ nome: String((x && x.nome) || 'Item'), qtd: +(x && x.qtd) || 0, custoUnit: +(x && x.custoUnit) || 0 }));
      if (nome === 'cotacoes' && Array.isArray(o.ofertas)) o.ofertas = o.ofertas.map(x => ({ fornecedorId: String((x && x.fornecedorId) || ''), preco: +(x && x.preco) || 0, frete: +(x && x.frete) || 0, prazo: +(x && x.prazo) || 1 }));
      return o;
    });
  }
  // devolve { dados, resumo } ou { erros }
  function validar(bruto) {
    if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) return { erros: ['O arquivo precisa ser um objeto { "editais": [...], ... } (o mesmo formato do Backup e do dados-modelo.json).'] };
    const novo = semDoc(bruto), erros = [], dados = {}, resumo = [];
    const conhecidas = [...Object.keys(LISTAS), ...Object.keys(BASE), 'config', 'prospeccao', 'semExemplos', 'readequada', 'garimpo', 'processos'];
    if (!Object.keys(novo).some(k => conhecidas.includes(k))) return { erros: ['Nenhum dado do IMPERIUM nesse arquivo (esperado: editais, fornecedores, propostas, contratos, faturas, config…).'] };
    Object.entries(LISTAS).forEach(([k, esq]) => { if (k in novo) { dados[k] = validarLista(k, novo[k], esq, erros); resumo.push(`${dados[k].length} ${k}`); } });
    Object.entries(BASE).forEach(([k, esq]) => {   // lista vazia = mantém as atuais
      if (!(k in novo) || (Array.isArray(novo[k]) && !novo[k].length)) return;
      dados[k] = validarLista(k, novo[k], esq, erros); resumo.push(`${dados[k].length} ${k}`);
    });
    if ('config' in novo) {
      const c = novo.config;
      if (!c || typeof c !== 'object' || Array.isArray(c)) erros.push('"config" precisa ser um objeto { "margemMinima": 12, ... }');
      else {
        const cfg = {};
        Object.entries(c).forEach(([k, v]) => { if (!CONFIG.includes(k)) return; const n = Number(v); if (v === '' || !isFinite(n)) erros.push(`config: "${k}" precisa ser número`); else cfg[k] = n; });
        if (Object.keys(cfg).length) { dados.config = cfg; resumo.push('regras'); }
      }
    }
    ['readequada', 'garimpo', 'processos'].forEach(k => { if (k in novo && novo[k]) { dados[k] = novo[k]; resumo.push(k); } });
    if ('prospeccao' in novo) {
      const p = novo.prospeccao;
      if (!p || typeof p !== 'object' || Array.isArray(p)) erros.push('"prospeccao" precisa ser um objeto { "leads": [...] }');
      else { dados.prospeccao = Object.assign({}, p, { leads: validarLista('prospeccao.leads', p.leads || [], LEAD, erros) }); resumo.push(`${dados.prospeccao.leads.length} leads`); }
    }
    if (erros.length) return { erros };
    if (!resumo.length) return { erros: ['O arquivo não traz nenhuma lista ou regra para trocar.'] };
    return { dados, resumo: resumo.join(', ') };
  }
  window.__impValidar = validar;   // usado pelos testes e pela aba Prospecção

  addOriginal('DOMContentLoaded', () => {
    const acoes = document.querySelector('.acoes-sistema');
    if (!document.getElementById('view-empresa') || !acoes) return;
    const toast = msg => { const w = document.getElementById('toast-wrap'); if (!w) return; const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg; w.appendChild(d); setTimeout(() => d.remove(), 4000); };
    const hoje = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}_${z(d.getHours())}${z(d.getMinutes())}`; };
    const salvo = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
    // estado vivo do motor (inclui os exemplos de fábrica que nunca foram gravados)
    const atual = () => { try { const s = window.__impEstado && window.__impEstado(); if (s) return Object.assign({}, s, salvo() || {}); } catch (e) {} return salvo(); };
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    // backup automático: baixa o arquivo E guarda as 3 últimas cópias no navegador
    function backup(motivo) {
      const s = atual() || {};
      const nome = `imperium-backup-${motivo}-${hoje()}.json`;
      try { const l = JSON.parse(localStorage.getItem(BACKUPS) || '[]'); l.unshift({ quando: new Date().toISOString(), motivo, dados: s }); localStorage.setItem(BACKUPS, JSON.stringify(l.slice(0, 3))); } catch (e) {}
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' })); a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      return nome;
    }
    function gravar(s) {
      localStorage.setItem(KEY, JSON.stringify(s));
      localStorage.removeItem(SEL);
      localStorage.setItem(RECARREGA, String(Date.now()));   // as outras abas recarregam
    }
    // o aviso aparece depois de a página recarregar com os dados novos
    const avisoDepois = msg => { sessionStorage.setItem('imp-aviso', msg); setTimeout(() => location.reload(), 700); };
    const guardado = sessionStorage.getItem('imp-aviso');
    if (guardado) { sessionStorage.removeItem('imp-aviso'); setTimeout(() => toast(guardado), 350); }

    acoes.insertAdjacentHTML('afterbegin', `<button class="leve sm" id="btnImportar" type="button" title="Carregar um arquivo .json (backup do IMPERIUM ou o dados-modelo.json preenchido)">⬆ Importar dados (JSON)</button><button class="leve sm" id="btnZerar" type="button" title="Tira todos os exemplos (faz backup antes)">✦ Começar do zero</button><input type="file" id="imp-arquivo" accept="application/json,.json" aria-label="Arquivo JSON para importar">`);
    const arq = document.getElementById('imp-arquivo');
    document.getElementById('btnImportar').onclick = () => { arq.value = ''; arq.click(); };
    arq.onchange = async () => {
      const f = arq.files[0]; if (!f) return;
      let bruto;
      try { bruto = JSON.parse(await f.text()); }
      catch (e) { return avisar('Arquivo recusado', `<p><b>${esc(f.name)}</b> não é um JSON válido (${esc(e.message)}).</p><p>Nada foi alterado.</p>`); }
      const r = validar(bruto);
      if (r.erros) return avisar('Arquivo recusado', `<p>Nada foi alterado. ${r.erros.length > 1 ? r.erros.length + ' problemas' : 'Problema'} em <b>${esc(f.name)}</b>:</p><ul class="imp-erros">${r.erros.slice(0, 8).map(x => `<li>${esc(x)}</li>`).join('')}${r.erros.length > 8 ? `<li>… e mais ${r.erros.length - 8}</li>` : ''}</ul><p class="mini">Modelo de cada campo: dados-modelo.json.</p>`);
      if (!await confirmar('Importar dados', `<p>Vai trocar: <b>${esc(r.resumo)}</b>.</p><p>O que não está no arquivo continua como está. Antes, um backup dos dados atuais é baixado.</p>`, { txt: 'Importar' })) return;
      const nome = backup('antes-importar');
      const s = Object.assign({}, atual() || {});
      Object.entries(r.dados).forEach(([k, v]) => { s[k] = k === 'config' ? Object.assign({}, s.config || {}, v) : v; });
      // listas que não vieram no arquivo e nunca foram salvas viriam com os exemplos do motor: entram vazias
      const antes = salvo() || {};
      Object.keys(LISTAS).forEach(k => { if (!(k in r.dados) && !Array.isArray(antes[k])) s[k] = []; });
      s.semExemplos = true; s.dadosReais = 1;
      gravar(s);
      avisoDepois(`Importado: ${r.resumo}. Backup salvo: ${nome}`);
    };
    document.getElementById('btnZerar').onclick = async () => {
      if (!await confirmar('Começar do zero', '<p>Tira <b>todos os exemplos e dados operacionais</b> (editais, fornecedores, cotações, propostas, documentos, comercial, contratos, faturas e leads da Prospecção) e deixa as abas prontas para os seus dados.</p><p>Ficam <b>intactas</b> as Regras do Arquiteto, as frentes e as empresas. Antes, um backup completo é baixado.</p>', { txt: 'Zerar e começar', perigo: true })) return;
      const nome = backup('antes-zerar');
      const s = salvo() || {};
      const z = { semExemplos: true, dadosReais: 1 };
      if (s.docsGerado) z.docsGerado = s.docsGerado;   // 20/12: zerou = o dossiê da GM não volta sozinho (só quando for gerado de novo)
      ['config', 'frentes', 'empresas'].forEach(k => { if (s[k] != null) z[k] = s[k]; });   // não salvos = os de fábrica do motor
      Object.keys(LISTAS).forEach(k => { z[k] = []; });
      z.prospeccao = Object.assign({}, s.prospeccao || {}, { leads: [] });
      gravar(z);
      avisoDepois(`Pronto: dados de exemplo tirados, regras, frentes e empresas mantidas. Backup salvo: ${nome}`);
    };
  });
})();

// 21/12/2026 · selo padrão (estilo em imperium-refino.css › .imp-selo): impSelo('ok'|'at'|'er'|'sd', fato conferido, base legal, dica do tooltip)
window.impSelo = (cls, txt, base, dica) => {
  const e = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return `<div class="imp-selo"${dica ? ` title="${e(dica)}"` : ''}><b class="${e(cls)}">${e(txt)}</b>${base ? `<span>Base: ${e(base)}</span>` : ''}</div>`;
};
