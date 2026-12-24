/* IMPERIUM · EDITAL INSERIDO (21/12/2026)
   Pedido do Thiago: "inserir o edital, o cérebro cria uma aba para esse edital, aparecem os formulários e documentações
   preenchidos como formulário (posso editar), no final clico em Concluir e gera os documentos para tentar pegar a licitação".
   Roda em 2 lugares:
   · CASCA (index.html): uma aba no topo para cada edital inserido (iframe pg-edital.html com name="ed:<id>").
   · PÁGINA (pg-edital.html): sem edital = tela "Inserir edital" (PDF → leitura); com edital = formulário + Concluir (kit).
   Leitura 100% no navegador (pdf.js); o PDF fica guardado no IndexedDB deste navegador para abrir na página citada.
   Nada aqui inventa dado: campo não achado fica vazio e marcado "preencher". */
(() => {
  const KEY = 'imperium.v2.state';
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';   // versão fixa (CDN flutuante já quebrou o mapa uma vez)
  const ehPagina = /\/pg-[a-z]+\.html/.test(location.pathname) || window.__IMP_PG === 1;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ler = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } };
  const gravar = s => localStorage.setItem(KEY, JSON.stringify(s));
  const rotuloAba = e => `${e.numero ? (/PREG/i.test(e.modalidade || 'Pregão') ? 'PE ' : '') + e.numero : 'Edital'} · ${String(e.municipio || e.orgao || '').split(/[\/·(]/)[0].replace(/^(Prefeitura( Municipal)? de|Munic[ií]pio de)\s*/i, '').trim().slice(0, 18)}`;

  /* ════════════════════════════════ CASCA: uma aba por edital ════════════════════════════════ */
  if (!ehPagina) {
    const nav = document.querySelector('nav.abas'), main = document.querySelector('main');
    if (!nav || !main) return;
    const ICONE = '<svg class="ico linha" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 12h6M9 16h4"/></svg>';
    const url = n => (typeof window.__impURL === 'function' ? window.__impURL(n) : n);   // pacote do AI Studio: blob
    const ancora = () => nav.querySelector('button[data-aba="edital"]') || nav.querySelector('button[data-aba="mapa"]');
    function abrir(b) {
      document.querySelectorAll('nav button,.aba').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      const k = b.dataset.aba, sec = document.getElementById('aba-' + k);
      sec.classList.add('on');
      if (!sec.querySelector('iframe')) sec.innerHTML = `<iframe class="real" name="ed:${esc(b.dataset.ed)}" src="${url('pg-edital.html')}" title="${esc(b.dataset.rotulo)}"></iframe>`;
      else try { const w = sec.querySelector('iframe').contentWindow; w.__impMostrar && w.__impMostrar(); } catch (e) {}
      try { const mf = document.getElementById('mapaFrame'); mf && mf.dataset.on === '1' && mf.contentWindow.postMessage('imp-pausa', location.origin); } catch (e) {}
      if (location.hash !== '#' + k) history.replaceState(null, '', '#' + k);
    }
    function sincronizar(focar) {
      const eds = (ler().editais || []).filter(e => e.abaPropria);
      const tem = new Set(eds.map(e => 'ed-' + e.id));
      nav.querySelectorAll('button[data-ed]').forEach(b => { if (!tem.has(b.dataset.aba)) { const sec = document.getElementById('aba-' + b.dataset.aba); const on = b.classList.contains('on'); b.remove(); sec && sec.remove(); if (on) ancora().click(); } });
      let depois = ancora();
      eds.forEach(e => {
        const k = 'ed-' + e.id, rot = rotuloAba(e);
        let b = nav.querySelector(`button[data-aba="${CSS.escape(k)}"]`);
        if (!b) {
          b = document.createElement('button'); b.type = 'button'; b.dataset.aba = k; b.dataset.ed = e.id; b.dataset.k = 'edital';
          b.className = 'aba-edital'; b.style.setProperty('--c', '#e8c77a');
          b.innerHTML = `${ICONE}<span class="rot"></span><i class="fechar" title="Fechar a aba (o edital continua na aba Editais)">×</i><span class="brilho"></span>`;
          b.onclick = ev => {
            if (ev.target.classList.contains('fechar')) {   // fecha só a aba; o edital fica no cérebro
              ev.stopPropagation(); const s = ler(), ed = (s.editais || []).find(x => x.id === e.id); if (ed) { ed.abaPropria = false; gravar(s); } sincronizar(); return;
            }
            abrir(b);
          };
          const sec = document.createElement('section'); sec.id = 'aba-' + k; sec.className = 'aba'; main.appendChild(sec);
        }
        b.dataset.rotulo = rot; b.querySelector('.rot').textContent = rot; b.title = `${e.orgao || ''} — ${String(e.objeto || '').slice(0, 120)}`;
        if (depois.nextElementSibling !== b) depois.after(b);
        depois = b;
      });
      if (focar) { const b = nav.querySelector(`button[data-ed="${CSS.escape(focar)}"]`); if (b) abrir(b); }
    }
    // outras abas (botão normal) desligam a aba de edital ativa
    nav.addEventListener('click', ev => { const b = ev.target.closest('button[data-aba]'); if (b && !b.dataset.ed) nav.querySelectorAll('button[data-ed]').forEach(x => x.classList.remove('on')); }, true);
    addEventListener('message', ev => { if (ev.origin !== location.origin && ev.origin !== 'null') return; const d = ev.data; if (d && d.tipo === 'imp-edital-aba') sincronizar(d.id); });
    addEventListener('storage', ev => { if (ev.key === KEY) sincronizar(); });
    const st = document.createElement('style');
    st.textContent = 'nav.abas button.aba-edital{border-style:dashed}nav.abas button.aba-edital .fechar{font-style:normal;margin-left:6px;opacity:.55;padding:0 3px;border-radius:4px}nav.abas button.aba-edital .fechar:hover{opacity:1;background:rgba(255,255,255,.12)}';
    document.head.appendChild(st);
    sincronizar();
    const h = location.hash.slice(1);
    if (h.startsWith('ed-')) { const b = nav.querySelector(`button[data-aba="${CSS.escape(h)}"]`); if (b) abrir(b); }
    return;
  }

  /* ════════════════════════════════ 1. LEITOR DO PDF ════════════════════════════════ */
  const semAc = s => String(s || '').normalize('NFC').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  async function lerPDF(bytes, progresso) {
    const pdfjs = await import(PDFJS + 'pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
    // 22/12: se o worker do CDN cair, o pdf.js fica esperando para sempre; 20 s por tentativa, 2 tentativas, depois aviso claro
    let doc = null;
    for (let t = 1; t <= 2 && !doc; t++) {
      const tarefa = pdfjs.getDocument({ data: new Uint8Array(bytes) });
      doc = await Promise.race([tarefa.promise, new Promise(r => setTimeout(() => r(null), 20000))]).catch(() => null);
      if (!doc) { try { tarefa.destroy(); } catch (e) {} }
    }
    if (!doc) throw new Error('Não consegui carregar o leitor de PDF (a internet oscilou). Solte o arquivo de novo.');
    const paginas = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const pg = await doc.getPage(n), tc = await pg.getTextContent();
      const its = tc.items.filter(i => i.str && (i.str.trim() || i.width > 0)).map(i => ({ s: i.str.trim() ? i.str : ' ', x: i.transform[4], y: i.transform[5], w: i.width, h: Math.hypot(i.transform[2], i.transform[3]) || 10 }));
      its.sort((a, b) => b.y - a.y || a.x - b.x);
      const linhas = [];
      for (const it of its) {
        const L = linhas[linhas.length - 1];
        if (L && Math.abs(L.y - it.y) <= Math.max(2.5, Math.min(L.h, it.h) * 0.5)) L.its.push(it); else linhas.push({ y: it.y, h: it.h, its: [it] });
      }
      linhas.forEach(L => { L.its = L.its.filter((it, k, a) => it.s !== ' ' || a.some(o => o.s !== ' ')); });
      paginas.push(linhas.filter(L => L.its.some(it => it.s !== ' ')).map(L => {
        L.its.sort((a, b) => a.x - b.x);
        let t = '', fim = null;
        for (const it of L.its) {
          if (it.s === ' ') { if (t && !/\s$/.test(t)) t += ' '; fim = it.x + it.w; continue; }
          if (fim !== null) { const gap = it.x - fim; if (gap > it.h * 1.2) t += '   '; else if (gap > it.h * 0.12 && !/\s$/.test(t) && !/^\s/.test(it.s)) t += ' '; }
          t += it.s; fim = it.x + it.w;
        }
        return t.replace(/\s+$/, '');
      }));
      pg.cleanup();
      if (progresso) progresso(n, doc.numPages);
    }
    await doc.destroy();
    return paginas;
  }
  // tira cabeçalho/rodapé repetido e número de página; devolve as linhas e o cabeçalho (serve para achar órgão/CNPJ)
  function limpar(paginas) {
    const chave = t => semAc(t).replace(/\d+/g, '#').replace(/\s+/g, ' ').trim();
    const conta = new Map();
    paginas.forEach(ls => { const vistos = new Set([...ls.slice(0, 6), ...ls.slice(-4)].map(chave)); vistos.forEach(k => conta.set(k, (conta.get(k) || 0) + 1)); });
    const minimo = Math.max(3, Math.ceil(paginas.length * 0.4));
    const repetida = new Set([...conta].filter(([k, n]) => n >= minimo && k.length > 2).map(([k]) => k));
    const linhas = [], cab = [];
    paginas.forEach((ls, i) => ls.forEach((t, j) => {
      const borda = j < 6 || j >= ls.length - 4, k = chave(t);
      if (borda && repetida.has(k)) { if (i < 2 && !cab.includes(t.trim())) cab.push(t.trim()); return; }
      if (/^\s*(P[AÁ]G(INA|\.)?\s*)?\d{1,3}(\s*(DE|\/)\s*\d{1,3})?\s*$/i.test(t)) return;
      linhas.push({ p: i + 1, t: t.normalize('NFC') });
    }));
    return { linhas, cab };
  }

  /* ════════════════════════════════ 2. ANALISADOR ════════════════════════════════ */
  const UFS = 'AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO';
  const ESTADOS = { ACRE: 'AC', ALAGOAS: 'AL', AMAPA: 'AP', AMAZONAS: 'AM', BAHIA: 'BA', CEARA: 'CE', 'DISTRITO FEDERAL': 'DF', 'ESPIRITO SANTO': 'ES', GOIAS: 'GO', MARANHAO: 'MA', 'MATO GROSSO DO SUL': 'MS', 'MATO GROSSO': 'MT', 'MINAS GERAIS': 'MG', PARA: 'PA', PARAIBA: 'PB', PARANA: 'PR', PERNAMBUCO: 'PE', PIAUI: 'PI', 'RIO DE JANEIRO': 'RJ', 'RIO GRANDE DO NORTE': 'RN', 'RIO GRANDE DO SUL': 'RS', RONDONIA: 'RO', RORAIMA: 'RR', 'SANTA CATARINA': 'SC', 'SAO PAULO': 'SP', SERGIPE: 'SE', TOCANTINS: 'TO' };
  const UN = 'UNIDADES?|UNID|UND|UN|PCTS?|PACOTES?|PCS?|PCA|PECAS?|PARES|PAR|KITS?|JOGOS?|JG|CXS?|CAIXAS?|RESMAS?|KG|MTS?|METROS?|M2|M²|M|ML|ROLOS?|RL|FRASCOS?|FR|LT|LITROS?|L|DZ|DUZIAS?|CENTO|MILHEIROS?|SERVICOS?|SV|MES|MESES|DIARIAS?|HORAS?|TON|SACOS?|SC|GL|GALOES|GALAO|BLOCOS?|BL|FARDOS?|FD|CONJUNTOS?|CJ|CONJ|VB|VERBA|TUBOS?|TB|POTES?|BISNAGAS?|AMPOLAS?';
  const RE_UN = new RegExp(`^(?:${UN})\\.?$`);
  const RE_MONEY = /^(?:R\$)?\d{1,3}(?:\.\d{3})*,\d{2,4}$/;
  const RE_NUM = /^\d{1,3}(?:\.\d{3})+$|^\d{1,7}$/;
  const brNum = v => +String(v).replace(/[R$\s]/g, '').replace(/\./g, '').replace(',', '.') || 0;
  const iso = (d, m, a) => `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const MESES = ['JANEIRO', 'FEVEREIRO', 'MARCO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
  const fmtCnpj = s => { const d = String(s).replace(/\D/g, ''); return d.length === 14 ? d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5') : s; };
  const limpo = s => String(s || '').replace(/\s+/g, ' ').replace(/\s+([,.;:])/g, '$1').trim();

  // exigências de habilitação: o que procurar no edital e como achar no cofre (nome normalizado do documento)
  const EXIGENCIAS = [
    ['ato', 'Jurídica', 'Ato constitutivo / contrato social em vigor', /ATO CONSTITUTIVO|CONTRATO SOCIAL|ESTATUTO SOCIAL|REGISTRO COMERCIAL/, /CONTRATO SOCIAL|ALTERACAO CONTRATUAL|ATO CONSTITUTIVO/],
    ['rep', 'Jurídica', 'Documento de identidade do representante', /DOCUMENTO DE IDENTIDADE|CEDULA DE IDENTIDADE|DOCUMENTO OFICIAL (DE IDENTIFICACAO )?COM FOTO|CARTEIRA DE IDENTIDADE/, /\bCNH\b|\bRG\b|IDENTIDADE/],
    ['cnpj', 'Fiscal', 'Inscrição no CNPJ', /CADASTRO NACIONAL DA? PESSOAS? JURIDICAS?|INSCRICAO NO CNPJ|\(CNPJ\)/, /^(?!.*CONSULTA).*(COMPROVANTE DE INSCRICAO[^.]{0,12}CNPJ|CARTAO CNPJ|INSCRICAO NO CNPJ)/],
    ['ie', 'Fiscal', 'Inscrição estadual (cadastro de contribuintes)', /CADASTRO DE CONTRIBUINTES ESTADUA|INSCRICAO ESTADUAL/, /INSCRICAO ESTADUAL|FICHA DE INSCRICAO CADASTRAL/],
    ['im', 'Fiscal', 'Inscrição municipal (cadastro de contribuintes)', /CADASTRO DE CONTRIBUINTES[^.]{0,30}MUNICIPA|INSCRICAO MUNICIPAL/, /INSCRICAO MUNICIPAL|\bCISC\b/],
    ['cndf', 'Fiscal', 'Regularidade federal (CND conjunta RFB/PGFN)', /FAZENDA NACIONAL|TRIBUTOS FEDERAIS|DIVIDA ATIVA DA UNIAO/, /CND FEDERAL|TRIBUTOS FEDERAIS/],
    ['cnde', 'Fiscal', 'Regularidade com a Fazenda Estadual', /FAZENDA ESTADUAL|TRIBUTOS ESTADUAIS|DEBITOS ESTADUAIS/, /CERTID[^.]{0,20}ESTADUA/],
    ['cndm', 'Fiscal', 'Regularidade com a Fazenda Municipal', /FAZENDA MUNICIPAL|TRIBUTOS MUNICIPAIS/, /CERTID[^.]{0,25}MUNICIPAL/],
    ['fgts', 'Fiscal', 'Regularidade com o FGTS (CRF)', /\bFGTS\b|FUNDO DE GARANTIA/, /FGTS|\bCRF\b/],
    ['cndt', 'Fiscal', 'Débitos trabalhistas (CNDT)', /DEBITOS TRABALHISTAS|\bCNDT\b|DEBITOS INADIMPLIDOS PERANTE A JUSTICA DO TRABALHO/, /CNDT|TRABALHISTA/],
    ['falencia', 'Econômica', 'Certidão de falência e recuperação judicial', /FALENCIA|RECUPERACAO JUDICIAL/, /FALENCIA/],
    ['balanco', 'Econômica', 'Balanço patrimonial e demonstrações contábeis', /BALANCO PATRIMONIAL/, /BALANCO/],
    ['indices', 'Econômica', 'Índices contábeis (LG, LC, SG)', /LIQUIDEZ GERAL|LIQUIDEZ CORRENTE|SOLVENCIA GERAL/, /INDICES/],
    ['capital', 'Econômica', 'Capital social / patrimônio líquido mínimo', /CAPITAL SOCIAL MINIMO|PATRIMONIO LIQUIDO MINIMO|CAPITAL MINIMO/, /CONTRATO SOCIAL|BALANCO/],
    ['atestado', 'Técnica', 'Atestado de capacidade técnica', /ATESTADO(?:S|\(S\))? DE CAPACIDADE|ATESTADOS? TECNICOS?|ATESTADOS? DE DESEMPENHO/, /ATESTADO/],
    ['alvara', 'Técnica', 'Alvará de funcionamento', /ALVARA DE (FUNCIONAMENTO|LICENCA|LOCALIZACAO)/, /ALVARA/],
    ['sanit', 'Técnica', 'Licença sanitária / ANVISA', /VIGILANCIA SANITARIA|LICENCA SANITARIA|\bANVISA\b|AUTORIZACAO DE FUNCIONAMENTO/, /SANITAR|ANVISA/],
    ['conselho', 'Técnica', 'Registro no conselho profissional', /\bCREA\b|\bCAU\b|\bCRQ\b|CONSELHO REGIONAL DE|ENTIDADE PROFISSIONAL COMPETENTE/, /CREA|CONSELHO/],
    ['inmetro', 'Técnica', 'Certificação INMETRO', /INMETRO/, /INMETRO/],
    ['laudo', 'Técnica', 'Laudos / ensaios (ABNT)', /LAUDOS?|ENSAIOS? (LABORATORIA|TECNIC)|ABNT NBR/, /LAUDO|ENSAIO/],
    ['sicaf', 'Cadastros', 'SICAF / cadastro do órgão', /\bSICAF\b|CERTIFICADO DE REGISTRO CADASTRAL/, /SICAF|REGISTRO CADASTRAL/],
    ['ceis', 'Cadastros', 'Consulta CEIS / CNEP (sanções)', /\bCEIS\b|\bCNEP\b|INIDONEAS E SUSPENSAS/, /CEIS|CNEP|SANC|INIDONE/],
    ['cnj', 'Cadastros', 'Consulta CNJ (improbidade)', /CONSELHO NACIONAL DE JUSTICA|IMPROBIDADE ADMINISTRATIVA E INELEGIBILIDADE|\bCNIA\b/, /CNJ|IMPROBIDADE/],
  ];

  function analisar(linhas, cab) {
    cab = cab || [];
    const T = linhas.map(l => l.t), U = T.map(semAc);
    const pag = i => (linhas[Math.max(0, Math.min(i, linhas.length - 1))] || {}).p || 1;
    const trecho = (i, n = 2) => limpo(T.slice(i, i + n).join(' ')).slice(0, 260);
    const campos = {}, avisos = [];
    const pos = (k, v, i, n) => { if (v !== '' && v != null && campos[k] == null) campos[k] = { v, p: pag(i), trecho: trecho(i, n) }; };
    // procura em janela de linhas (o PDF quebra frases entre linhas): devolve {i, m} na linha onde a janela começa
    const janela = (re, { de = 0, ate = U.length, tam = 2 } = {}) => {   // i = linha exata do achado; i0 = começo da janela
      for (let i = de; i < Math.min(ate, U.length); i++) {
        const partes = U.slice(i, i + tam), m = partes.join(' ').match(re);
        if (m) { let k = 0, acc = 0; while (k < partes.length - 1 && acc + partes[k].length + 1 <= m.index) { acc += partes[k].length + 1; k++; } return { i: i + k, i0: i, m }; }
      }
      return null;
    };
    const original = (i, tam, m, g = 1) => {   // pega o texto original (com acento) do grupo g
      const u = U.slice(i, i + tam).join(' '), t = T.slice(i, i + tam).join(' ');
      const k = u.indexOf(m[g], m.index); return k < 0 ? m[g] : t.substr(k, m[g].length);
    };
    // títulos de habilitação ("11. HABILITAÇÃO", "7.2. HABILITAÇÃO FISCAL…", "6.7. Requisitos de habilitação"); o índice (termina em ";") não conta
    const titHab = U.map((u, i) => /^\s*\d{1,2}(\.\d{1,2})*\.?\s+(DA |DOS )?(DOCUMENTOS (DE|DA) |REQUISITOS DE )?HABILITACAO\b/.test(u) && !/;\s*$|\.{4,}/.test(u) ? i : -1).filter(i => i >= 0);
    const inicioHab = titHab.length ? titHab[0] : 0;

    // ── identificação ──
    let r = janela(/PREG[AÃ]O\s+(?:ELETRONICO|PRESENCIAL)?\s*(?:-\s*)?(?:SRP|PARA REGISTRO DE PRECOS)?\s*(?:N[º°O.]*\s*)?[:\s]*(\d{1,5}\s*\/\s*\d{2,4})/, { tam: 2 })
      || janela(/(?:EDITAL|CONCORRENCIA(?: ELETRONICA)?|DISPENSA(?: ELETRONICA)?)\s*(?:DE LICITACAO\s*)?N[º°O.]*\s*(\d{1,5}\s*\/\s*\d{2,4})/);
    if (r) pos('numero', r.m[1].replace(/\s/g, ''), r.i);
    r = janela(/PROCESSO(?:\s+ADMINISTRATIVO|\s+LICITATORIO|\s+SEI)?(?:\s+N[º°O.]*)?[\s:]*(\d[\d.\-]*\s*\/\s*\d{2,4}(?:-\d{1,2})?)/, { tam: 2 });
    if (r) pos('processo', r.m[1].replace(/\s/g, ''), r.i);
    r = janela(/(PREGAO ELETRONICO|PREGAO PRESENCIAL|CONCORRENCIA ELETRONICA|CONCORRENCIA|DISPENSA ELETRONICA|DISPENSA DE LICITACAO|LEILAO|DIALOGO COMPETITIVO)/, { tam: 1 });
    if (r) pos('modalidade', { 'PREGAO ELETRONICO': 'Pregão Eletrônico', 'PREGAO PRESENCIAL': 'Pregão Presencial', 'CONCORRENCIA ELETRONICA': 'Concorrência Eletrônica', CONCORRENCIA: 'Concorrência', 'DISPENSA ELETRONICA': 'Dispensa Eletrônica', 'DISPENSA DE LICITACAO': 'Dispensa de Licitação', LEILAO: 'Leilão', 'DIALOGO COMPETITIVO': 'Diálogo Competitivo' }[r.m[1]], r.i, 1);
    r = janela(/REGISTRO DE PRECOS|\bSRP\b/, { ate: 400, tam: 1 });
    pos('srp', r ? 'Sim' : 'Não', r ? r.i : 0, 1);

    // objeto: bloco depois de "OBJETO:" até o próximo título; senão "tem por objeto ..."
    let io = U.findIndex((u, i) => i < 600 && /^\s*(\d+(\.\d+)*\.?\s*)?(DO )?OBJETO\s*:?\s*$|^\s*OBJETO\s*:/.test(u) && !/\.{4,}/.test(u));
    if (io >= 0) {
      const ini = T[io].replace(/^\s*(\d+(\.\d+)*\.?\s*)?(DO )?OBJETO\s*:?\s*/i, ''), partes = ini ? [ini] : [];
      for (let j = io + 1; j < Math.min(io + 14, T.length); j++) {
        const u = U[j];
        if (/^\s*\d+(\.\d+)+\.?\s/.test(u) && partes.length) { if (!/^\s*\d+(\.\d+)+\.?\s+(O PRESENTE|CONSTITUI|A PRESENTE)/.test(u)) break; }
        if (/:\s*$/.test(u) && partes.length) break;
        partes.push(T[j].replace(/^\s*\d+(\.\d+)+\.?\s+(O presente [^,]*? tem por objeto (o |a )?|Constitui objeto [^,]*? (o |a )?|O objeto d[ao] presente [^,]*? (é|consiste n[ao]) (o |a )?)/i, ''));
        if (/\.\s*$/.test(u)) break;
      }
      const v = limpo(partes.join(' ')).replace(/,?\s*conforme (as )?(condições|especificações|descrição|quantidades|o Termo|Termo|anexo)[\s\S]*$/i, '').replace(/\.$/, '');
      if (v.length > 15) pos('objeto', v, io, 3);
    }
    if (!campos.objeto) { r = janela(/TEM POR OBJETO\s+(?:O |A )?(.{20,600}?)(?:,?\s*CONFORME|\.\s*$)/, { tam: 6 }); if (r) pos('objeto', limpo(original(r.i0, 6, r.m)), r.i, 3); }

    // órgão, CNPJ, município, UF
    let ic = U.findIndex((u, i) => i < 400 && /^\s*(CONTRATANTE|ORGAO( GERENCIADOR| LICITANTE)?|ENTIDADE|UNIDADE (GESTORA|COMPRADORA))\s*:/.test(u));
    if (ic >= 0) { const v = T[ic].split(':').slice(1).join(':').trim() || T[ic + 1] || ''; if (v.length > 4) pos('orgao', limpo(v), ic, 2); }
    r = janela(/^\s*(?:O|A)\s+((?:MUNICIPIO|PREFEITURA|ESTADO|SECRETARIA|FUNDO|CAMARA|UNIVERSIDADE|INSTITUTO|TRIBUNAL|CONSORCIO|SERVICO|EMPRESA|COMPANHIA|HOSPITAL|FUNDACAO|AUTARQUIA|GOVERNO|AGENCIA|SUPERINTENDENCIA)[^,]{3,160}?)\s*,/, { tam: 2, ate: 500 });
    if (r && !campos.orgao) pos('orgao', limpo(original(r.i0, 2, r.m)), r.i, 2);
    if (!campos.orgao) {   // cabeçalho: a linha mais específica (Universidade/Prefeitura antes de Ministério/Estado/Governo)
      const linhasCab = [...cab, ...T.slice(0, 15)].map(c => c.trim()), ORG = /^(PREFEITURA|MUNICIPIO|CAMARA|SECRETARIA|GOVERNO|UNIVERSIDADE|INSTITUTO|TRIBUNAL|FUNDO|CONSORCIO|HOSPITAL|FUNDACAO|MINISTERIO|ESTADO D|SERVICO|AGENCIA|EMPRESA|COMPANHIA|COMANDO|SUPERINTENDENCIA)/;
      const h = linhasCab.filter(c => ORG.test(semAc(c)) && c.length < 120).sort((a, b) => /^(MINISTERIO|ESTADO D|GOVERNO)/.test(semAc(a)) - /^(MINISTERIO|ESTADO D|GOVERNO)/.test(semAc(b)))[0];
      if (h) campos.orgao = { v: limpo(h), p: 1, trecho: h };
    }
    r = janela(/INSCRIT[OA] NO CNPJ(?:\/MF)?(?: SOB O)?(?: N[º°O.]*)?\s*(\d{2}\.?\d{3}\.?\d{3}\s*\/\s*\d{4}\s*[-–—]?\s*\d{2})/, { tam: 2, ate: 600 })
      || janela(/CNPJ(?:\/MF)?[^0-9]{0,20}(\d{2}\.?\d{3}\.?\d{3}\s*\/\s*\d{4}\s*[-–—]?\s*\d{2})/, { tam: 1, ate: 300 });
    if (r) pos('cnpjOrgao', fmtCnpj(r.m[1]), r.i, 2);
    else { const h = cab.map(c => c.match(/(\d{2}\.?\d{3}\.?\d{3}\s*\/\s*\d{4}\s*[-–—]?\s*\d{2})/)).find(Boolean); if (h) campos.cnpjOrgao = { v: fmtCnpj(h[1]), p: 1, trecho: h.input }; }
    const fontesLocal = [...cab.map(t => ({ t, i: -1 })), ...T.slice(0, 120).map((t, i) => ({ t, i }))];
    for (const { t, i } of fontesLocal) {
      const m = t.match(new RegExp(`(?:^|,\\s*|-\\s*)([A-ZÀ-Ú][A-Za-zÀ-ú' ]{2,40}?)\\s*[\\/–-]\\s*(${UFS})\\b`));
      if (m) { campos.municipio = campos.municipio || { v: m[1].trim(), p: i < 0 ? 1 : pag(i), trecho: t.trim() }; campos.uf = campos.uf || { v: m[2], p: i < 0 ? 1 : pag(i), trecho: t.trim() }; break; }
    }
    if (!campos.uf) { const h = [...cab, ...T.slice(0, 40)].map(semAc).map(u => (u.match(/ESTADO D[AOE] ([A-Z ]+)/) || [])[1]).find(x => x && ESTADOS[x.trim()]); if (h) campos.uf = { v: ESTADOS[h.trim()], p: 1, trecho: 'Estado d' + h }; }
    if (!campos.municipio) { r = janela(/MUNICIPIO DE ([A-Z][A-Z ]{2,40}?)(?:\s*[,\/–-]|\s+ATRAVES|\s+TORNA)/, { ate: 400, tam: 1 }); if (r) pos('municipio', limpo(original(r.i0, 1, r.m)).replace(/\b\w/g, c => c.toUpperCase()).replace(/\B\w+/g, w => w.toLowerCase()), r.i, 1); }

    // datas da sessão
    for (let i = 0; i < Math.min(U.length, 900); i++) {
      if (!/ABERTURA|SESSAO PUBLICA|INICIO DA (SESSAO|DISPUTA)|DATA DA SESSAO|REALIZACAO DO (CERTAME|PREGAO)|DATA DE (REALIZACAO|INICIO)/.test(U[i])) continue;
      const j = U.slice(i, i + 2).join(' ');
      let m = j.match(/(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})(?:[^0-9]{0,12}(\d{1,2})\s*(?::|H)\s*(\d{2})?)?/);
      if (!m) { const n = j.match(/(\d{1,2}) DE (JANEIRO|FEVEREIRO|MARCO|ABRIL|MAIO|JUNHO|JULHO|AGOSTO|SETEMBRO|OUTUBRO|NOVEMBRO|DEZEMBRO) DE (\d{4})(?:[^0-9]{0,12}(\d{1,2})\s*(?::|H)\s*(\d{2})?)?/); if (n) m = [n[0], n[1], MESES.indexOf(n[2]) + 1, n[3], n[4], n[5]]; }
      if (m) { pos('abertura', iso(m[1], m[2], m[3]), i, 2); if (m[4]) pos('horaAbertura', `${String(m[4]).padStart(2, '0')}:${m[5] || '00'}`, i, 2); break; }
    }
    r = janela(/CRITERIO DE JULGAMENTO[\s:]*(?:O DE |SERA O DE |SERA |DE )?(MENOR PRECO(?: POR| GLOBAL)?(?: ITEM| LOTE| GRUPO| GLOBAL)?|MAIOR DESCONTO(?: POR ITEM| POR LOTE| GLOBAL)?|MAIOR RETORNO ECONOMICO|TECNICA E PRECO|MELHOR TECNICA)/, { tam: 3 })
      || janela(/(MENOR PRECO POR (?:ITEM|LOTE|GRUPO)|MENOR PRECO GLOBAL|MAIOR DESCONTO)/, { tam: 1 });
    if (r) pos('criterio', r.m[1].replace(/\s+/g, ' ').toLowerCase().replace(/^./, c => c.toUpperCase()).replace('preco', 'preço'), r.i, 2);
    r = janela(/MODO DE DISPUTA[\s:]*(?:SERA (?:O )?)?(ABERTO E FECHADO|FECHADO E ABERTO|ABERTO|FECHADO)/, { tam: 3 }) || janela(/MODO DE DISPUTA[^.]{0,60}(ABERTO E FECHADO|FECHADO E ABERTO|ABERTO)/, { tam: 2 });
    if (r) pos('modoDisputa', r.m[1].charAt(0) + r.m[1].slice(1).toLowerCase(), r.i, 2);
    const PORTAIS = /(compras\.gov\.br|comprasnet\.gov\.br|gov\.br\/compras|portaldecompraspublicas\.com\.br|licitanet\.com\.br|bll\.org\.br|bnc\.org\.br|licitacoes-e\.com\.br|bbmnet\.com\.br|comprasbr\.com\.br|licitamaisbrasil\.com\.br|bolsadelicitacoes|pregaobanrisul|compraspara\.pa\.gov\.br|compras\.mg\.gov\.br|bec\.sp\.gov\.br|e-?licitacoes?\.[a-z.]+)/i;
    for (let i = 0; i < T.length; i++) { const m = T[i].match(PORTAIS); if (m) { pos('portal', 'www.' + m[1].replace(/^www\./i, '').toLowerCase(), i, 1); break; } }
    r = janela(/(?:AGENTE DE CONTRATACAO|PREGOEIR[OA])(?:\s*\(A\))?(?: DESIGNAD[OA])?(?:\s*\(A\))?\s*:\s*([A-Z][A-Z ]{6,70})$/, { tam: 2, ate: 600 });
    if (r) pos('agente', limpo(original(r.i0, 2, r.m)), r.i, 2);

    // participação ME/EPP, prazos, garantias, amostra, visita
    const li = U.findIndex(u => /LOTES?[^.]{0,40}(COTA RESERVADA|EXCLUSIV)/.test(u) || /(EXCLUSIV[AO]S?|COTA RESERVADA)[^.]{0,60}(MEI|ME\b|MICROEMPRESA|ME\/EPP)/.test(u));
    if (li >= 0) { pos('meEppTxt', limpo(T.slice(li, li + 2).join(' ')).split(/\s\d+\.\d+(\.\d+)*\.?\s/)[0].slice(0, 220), li, 2); }
    else { r = janela(/AMPLA (PARTICIPACAO|CONCORRENCIA)/, { tam: 1 }); if (r) pos('meEppTxt', 'Ampla participação (sem exclusividade ME/EPP)', r.i, 1); }
    r = janela(/VALIDADE[^.]{0,60}?(?:MINIMA DE |MINIMA |INFERIOR A |DE |SERA DE |E DE )\s*(\d{2,3})\s*\(/, { tam: 2 });
    if (r) {
      pos('validadeDias', +r.m[1], r.i, 2);
      const c = U.slice(r.i, r.i + 3).join(' ').match(/CONTAD[OA]S?\s+(?:A\s*PARTIR\s+)?(DA DATA DE (?:SUA )?(?:APRESENTACAO|ENTREGA|ABERTURA)(?: DA(?:S)? PROPOSTAS?| DA SESSAO(?: PUBLICA)?)?|DA ABERTURA DA SESSAO(?: PUBLICA)?|DA DATA DA SESSAO(?: PUBLICA)?)/);
      if (c) { const t = T.slice(r.i, r.i + 3).join(' '), k = U.slice(r.i, r.i + 3).join(' ').indexOf(c[1]); pos('validadeContagem', limpo(t.substr(k, c[1].length)).toLowerCase(), r.i, 3); }
    }
    r = janela(/(?:PRAZO (?:MAXIMO )?(?:DE |PARA (?:A )?)?ENTREGA|ENTREGA[^.]{0,90}?PRAZO(?: MAXIMO)?(?: DE| ATE)?)[^.]{0,120}?(\d{1,3})\s*\([^)]*\)\s*DIAS(\s+CORRIDOS|\s+UTEIS)?/, { tam: 3 });
    if (r) { pos('prazoEntregaDias', +r.m[1], r.i, 3); if (r.m[2]) pos('prazoEntregaTipo', r.m[2].trim().toLowerCase().replace('uteis', 'úteis'), r.i, 3); }
    r = janela(/LOCAL DE ENTREGA\s*:\s*(.{6,})$/, { tam: 1 });
    if (r) pos('localEntrega', limpo(original(r.i0, 1, r.m) + (/[,\-–]\s*$/.test(T[r.i]) ? ' ' + (T[r.i + 1] || '') : '')).replace(/[,\-–]\s*$/, ''), r.i, 2);
    r = janela(/(NAO HAVERA|NAO SERA) EXIGI?DA?(?:ENCIA)? (?:DE |DA )?GARANTIA D[AE] PROPOSTA/, { tam: 2 }); const gp = janela(/GARANTIA D[AE] PROPOSTA[^.]{0,120}?(\d{1,2}(?:,\d+)?)\s*%/, { tam: 2 });
    r = r ? (pos('garantiaProposta', 'Não exige', r.i, 2), r) : gp ? (pos('garantiaProposta', gp.m[1] + '% do valor estimado', gp.i, 2), gp) : null;
    r = janela(/(NAO HAVERA|NAO SERA) EXIGI?DA?(?:ENCIA)? (?:DE |DA )?GARANTIA D[AE] (CONTRATACAO|EXECUCAO|CONTRATO)/, { tam: 2 }); const gc = janela(/GARANTIA D[AE] (?:EXECUCAO|CONTRATACAO|CONTRATO)[^.]{0,160}?(\d{1,2}(?:,\d+)?)\s*%/, { tam: 2 });
    if (r) pos('garantiaContrato', 'Não exige', r.i, 2); else if (gc) pos('garantiaContrato', gc.m[1] + '% do valor do contrato', gc.i, 2);
    r = janela(/APRESENTACAO DE AMOSTRAS?|AMOSTRAS? (FISICAS?|DO PRODUTO|DOS PRODUTOS)|EXIGENCIA DE AMOSTRA/, { tam: 2, de: Math.max(0, inicioHab - 400) });
    if (r) pos('amostra', /NAO (SERA|HAVERA)[^.]{0,30}AMOSTRA/.test(U.slice(r.i, r.i + 2).join(' ')) ? 'Não exige' : /PROVISORIAMENTE/.test(U.slice(r.i - 1, r.i + 3).join(' ')) ? 'Sim, do 1º colocado provisório' : 'Prevista no edital', r.i, 3);
    r = janela(/VISITA TECNICA|VISTORIA (TECNICA|PREVIA)/, { tam: 2 });
    if (r) { const j = U.slice(r.i, r.i + 3).join(' '); pos('visita', /FACULTATIVA|NAO (SERA|E) OBRIGATORIA/.test(j) ? 'Facultativa' : /DISPENSAD|NAO HAVERA/.test(j) ? 'Não exige' : 'Prevista no edital', r.i, 3); }
    r = janela(/(?:LIQUIDEZ GERAL|\bLG\b)[\s\S]{0,400}?(?:SUPERIOR(?:ES)?|MAIOR(?:ES)?)(?: OU IGUA(?:L|IS))?\s*(?:A|QUE)\s*(\d+(?:,\d+)?)/, { tam: 6, de: Math.max(0, inicioHab - 50) });
    if (r) pos('indiceMin', brNum(r.m[1]), r.i, 3);
    r = janela(/(?:CAPITAL SOCIAL|PATRIMONIO LIQUIDO)[^%]{0,200}?(\d{1,2}(?:,\d+)?)\s*%/, { tam: 3, de: Math.max(0, inicioHab - 50) });
    if (r) pos('capitalMinPct', brNum(r.m[1]), r.i, 3);
    r = janela(/(?:APRESENTACAO|COMPROVACAO|NO MINIMO)[^.]{0,40}ATESTADO(?:S|\(S\))? DE CAPACIDADE TECNICA|ATESTADO(?:S|\(S\))? DE CAPACIDADE TECNICA[^.]{0,60}(?:QUE COMPROVE|COMPATIVE|PERTINENTE)/, { tam: 3, de: inicioHab }) || janela(/ATESTADO(?:S|\(S\))? DE CAPACIDADE TECNICA/, { tam: 2, de: inicioHab });
    if (r) { const t = T.slice(r.i0, r.i0 + 4).join(' '), k = U.slice(r.i0, r.i0 + 4).join(' ').indexOf(r.m[0]); const pc = U.slice(r.i, r.i + 6).join(' ').match(/(\d{2})\s*%\s*\(/); pos('atestado', (pc ? `Mínimo ${pc[1]}% · ` : '') + limpo(t.slice(Math.max(0, k))).split(/(?<=\.)\s+(?=\d|[A-Z])/)[0].slice(0, 320), r.i, 3); }
    r = janela(/INEXEQU[\s\S]{0,260}?(\d{2})\s*%\s*\(/, { tam: 4 });
    if (r) pos('gatilhoPct', +r.m[1], r.i, 3);
    r = janela(/(?:VALOR (?:GLOBAL|TOTAL ESTIMADO|ESTIMADO(?: TOTAL| GLOBAL)?(?: DA CONTRATACAO)?|MAXIMO(?: ACEITAVEL| GLOBAL)?)|TOTAL (?:VALOR )?GLOBAL)[^\n]{0,80}?R\$\s*(\d{1,3}(?:\.\d{3})*,\d{2})/, { tam: 1 });
    if (r) pos('valorEstimado', brNum(r.m[1]), r.i, 1);
    if (janela(/ORCAMENTO (?:ESTIMADO )?(?:SERA )?SIGILOSO|CARATER SIGILOSO/, { tam: 1 })) avisos.push('Orçamento sigiloso: o valor estimado não está no edital.');

    // ── itens e lotes ──
    const itens = [], vistos = new Set(); let lote = '01', ultimaLinhaItem = -9;
    const ehCabecalho = u => (u.match(/\b(ITEM|DESCRICAO|ESPECIFICACAO|QUANT\.?|QUANTIDADE|QTDE?|UNID\.?|UNIDADE|MEDIDA|VALOR|UNIT\.?|UNITARIO|PRECO|CATMAT|CATSER|CODIGO|TOTAL|MARCA)\b/g) || []).length >= 2 || /^(\s*(ITEM|DESCRICAO|QUANT\.?|UNID\.?|MEDIDA|MIN|VALOR|UNIT\.?|DE|TOTAL)\s*)+$/.test(u);
    // célula quebrada em várias linhas: "Camiseta em malha PV   R$" / "1 Unidade 500 R$ 35,90" / "manga curta   17.950,00" → o texto fica, o valor solto sai
    const RE_VAL = /R\$\s*\d{1,3}(?:\.\d{3})*,\d{2}|\b\d{1,3}(?:\.\d{3})*,\d{2}\b|R\$/g;
    const semValor = s => limpo(String(s).replace(RE_VAL, ' '));
    const valoresSoltos = j => j >= 0 && j < U.length ? (U[j].match(/\d{1,3}(?:\.\d{3})*,\d{2}/g) || []).map(brNum) : [];
    const texto = (u) => { const v = semValor(u); return /[A-Z]{3,}/.test(v) && v.length < 90 && !ehCabecalho(v) && !/^\s*(LOTE|GRUPO|VALOR|TOTAL|SUBTOTAL)\b/.test(v) && !/^\s*[A-Z][A-Z ]{3,}:/.test(v) && !/^\s*\d+(\.\d+)+\.?\s/.test(v); };
    const linhaItem = [];
    for (let i = 0; i < U.length; i++) {
      const u = U[i];
      const ml = u.match(/^\s*(?:LOTE|GRUPO)\s*(?:N[º°O.]*\s*)?(\d{1,3})\b(?!\s*(?:E|,)\s*\d)/);
      if (ml) { lote = ml[1].padStart(2, '0'); continue; }
      const m = u.match(/^\s*(\d{1,4})\s*[.)\-–]?\s+(.+)$/);
      if (!m) continue;
      const restoT = T[i].slice(T[i].length - m[2].length);
      const cellsU = m[2].split(/\s{3,}/), cellsT = restoT.split(/\s{3,}/);
      let desc = [], nums = [], un = '', money = [];
      cellsU.forEach((cu, k) => {
        const toks = cu.trim().split(/\s+/).filter(Boolean);
        const textual = toks.some(t => /[A-Z]{2,}/.test(t) && !RE_UN.test(t) && t !== 'R$');
        if (textual) { if (!desc.length || (!nums.length && !money.length)) desc.push((cellsT[k] || cu).trim()); return; }   // código CATMAT antes da descrição não apaga a descrição
        toks.forEach(t => { if (t === 'R$') return; if (RE_MONEY.test(t)) money.push(brNum(t)); else if (RE_UN.test(t)) un = un || t.replace('.', ''); else if (RE_NUM.test(t)) nums.push(brNum(t)); });
      });
      if (desc.length === 1 && !nums.length && !money.length) {   // sem colunas largas: lê do fim para o começo
        const toksU = m[2].trim().split(/\s+/), toksT = restoT.trim().split(/\s+/); let k = toksU.length;
        while (k > 0 && (toksU[k - 1] === 'R$' || RE_MONEY.test(toksU[k - 1]) || RE_UN.test(toksU[k - 1]) || RE_NUM.test(toksU[k - 1]))) k--;
        if (k < toksU.length) { desc = [toksT.slice(0, k).join(' ')]; toksU.slice(k).forEach(t => { if (t === 'R$') return; if (RE_MONEY.test(t)) money.push(brNum(t)); else if (RE_UN.test(t)) un = un || t.replace('.', ''); else nums.push(brNum(t)); }); }
      }
      if (!(money.length || un) || !(nums.length || money.length)) continue;
      const num = m[1].padStart(2, '0'), chave = lote + '-' + num;
      if (vistos.has(chave)) continue;
      let qtd = nums[0] || 0, vu = money.length >= 2 ? money[money.length - 2] : money[0] || 0, vt = money.length >= 2 ? money[money.length - 1] : 0, confere = false;
      if (!vt && vu) { const c = [...valoresSoltos(i - 1), ...valoresSoltos(i + 1)].find(v => nums.some(n => Math.abs(n * vu - v) <= Math.max(1, v * 0.005))); if (c) vt = c; }   // total quebrado na linha de cima/baixo
      if (vt) { const q = nums.find(n => Math.abs(n * vu - vt) <= Math.max(1, vt * 0.005)); if (q) { qtd = q; confere = true; } }
      if (!qtd) continue;
      vistos.add(chave);
      linhaItem.push(i);
      itens.push({ lote, item: num, nome: limpo(desc.join(' ')), unidade: (un || 'UNID').toUpperCase(), qtd, valorEstimadoUnit: vu, valorPropUnit: 0, custoUnit: 0, marca: '', modelo: '', spec: '', confere, p: pag(i), _i: i });
      ultimaLinhaItem = i;
    }
    // descrição quebrada em várias linhas (ex.: "Caderno de Desenho com" / 01 ... / "Espiral"): linhas de texto entre itens
    itens.forEach((it, n) => {
      const ant = itens[n - 1], prox = itens[n + 1];
      const antes = []; for (let j = it._i - 1; j > (ant ? ant._i : it._i - 4) && j >= it._i - 3; j--) { if (texto(U[j])) antes.unshift(j); else break; }
      const depois = []; for (let j = it._i + 1; j < (prox ? prox._i : it._i + 3) && j <= it._i + 2; j++) { if (texto(U[j])) depois.push(j); else break; }
      it._antes = antes; it._depois = depois;
    });
    itens.forEach((it, n) => {
      const prox = itens[n + 1];
      let meus = [...it._antes, ...it._depois];
      if (prox) {   // linhas no meio de dois itens: metade para cada um, a não ser que um deles já tenha descrição própria
        const meio = it._depois.filter(j => prox._antes.includes(j));
        if (meio.length) {
          const fica = it.nome && !prox.nome ? [] : !it.nome && prox.nome ? meio : meio.slice(0, Math.ceil(meio.length / 2));
          meus = meus.filter(j => !meio.includes(j) || fica.includes(j));
          prox._antes = prox._antes.filter(j => !fica.includes(j));
        }
      }
      if (it.nome && it._antes.length + it._depois.length && !meus.some(j => it._antes.includes(j))) meus = meus.filter(j => !it._antes.includes(j));
      if (!it.nome || meus.length) it.nome = limpo([...meus.filter(j => j < it._i).map(j => semValor(T[j])), it.nome, ...meus.filter(j => j > it._i).map(j => semValor(T[j]))].join(' '));
      if (!it.nome) it.nome = `Item ${it.item}`;
    });
    itens.forEach(it => { delete it._i; delete it._antes; delete it._depois; });
    // especificação do TR: título em caixa alta seguido de ":" ("MOCHILA ESCOLAR COM RODAS: Mochila para ...")
    const PARE = new Set(['DE', 'DA', 'DO', 'COM', 'E', 'EM', 'PARA', 'A', 'O', 'AS', 'OS', 'FLS', 'MAT', 'TIPO']);
    const toks = s => new Set(semAc(s).replace(/[^A-Z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !PARE.has(w)));
    const primeiras = new Set(itens.map(it => [...toks(it.nome)][0]).filter(Boolean));
    const titulos = [];
    T.forEach((t, i) => {
      if (i < ultimaLinhaItem - 2) return;
      const m = t.match(/^\s*([A-ZÀ-Ú][A-ZÀ-Ú0-9 ,.\-–()/º°]{4,110}?)\s*(?::\s*(\S.*)|\s+(?=[a-zà-ú(])(.*)|$)/);
      if (!m) return;
      const nome = m[1].replace(/[\s\-–]+$/, ''), pal = semAc(nome).split(/[^A-Z]+/).filter(w => w.length >= 3);
      if (pal.length < 2 || !primeiras.has(pal[0])) return;
      if (m[2] === undefined && m[3] === undefined && !/:\s*$/.test(t)) return;
      titulos.push({ i, nome, tk: toks(nome) });
    });
    itens.forEach(it => {
      const a = toks(it.nome); if (!a.size) return;
      let melhor = null, nota = 0, extra = 99;
      const mesmo = titulos.filter(t => t.tk.has([...a][0]));   // título com o mesmo substantivo do item ("ESTOJO …" para "Estojo Escolar") vem antes
      (mesmo.length ? mesmo : titulos).forEach(t => { let c = 0; a.forEach(w => t.tk.has(w) && c++); const s = c / a.size, x = t.tk.size - c; if (c && (s > nota || (s === nota && x < extra))) { nota = s; melhor = t; extra = x; } });
      if (!melhor || nota < 0.5) return;
      const partes = [T[melhor.i].includes(':') ? T[melhor.i].replace(/^\s*[^:]+:\s*/, '') : T[melhor.i].trim()];
      for (let j = melhor.i + 1; j < Math.min(melhor.i + 160, T.length); j++) {
        if (titulos.some(t => t.i === j) || /^\s*(LOTE|GRUPO)\s*\d|^\s*\d+(\.\d+)+\.?\s|^\s*(ANEXO|TERMO DE REFERENCIA)\b|^\s*\d+\.\s+[A-Z]{4}/.test(U[j])) break;
        partes.push(T[j]);
      }
      it.spec = limpo(partes.join(' ').replace(/-\s+(?=[a-zà-ú])/g, '')).slice(0, 12000); it.specP = pag(melhor.i);
    });

    // ── exigências de habilitação ──
    const exigencias = EXIGENCIAS.map(([id, grupo, nome, re]) => {
      let achou = null, dist = 1e9;
      U.forEach((u, i) => { if (!re.test(u)) return; const t = titHab.filter(h => h <= i).pop(); const d = t == null ? 1e8 : i - t; if (d < dist && (d < 150 || achou == null)) { dist = d; achou = i; } });
      if (achou == null) return null;
      const fora = titHab.length && dist >= 150 && grupo !== 'Cadastros';   // citado longe da habilitação (ex.: impugnação): vem desmarcado para você conferir
      return { id, grupo, nome, p: pag(achou), trecho: (fora ? '[citado fora da habilitação: conferir] ' : '') + trecho(achou, 2), exigido: true, docId: '', na: !!fora };
    }).filter(Boolean);

    // ── modelos de declaração do próprio edital (anexo) ──
    const blocoDecl = titulo => {
      const it = U.findIndex((u, i) => titulo.test(u) && !/\.{4,}|;\s*$/.test(u) && !/^\s*(ANEXO [IVX]+\s*:)/.test(u) && (i > U.length * 0.3));
      if (it < 0) return null;
      const anexo = ((U.slice(Math.max(0, it - 3), it + 1).join(' ').match(/ANEXO ([IVXL]+)\b/) || [])[1]);
      const out = []; let cur = null;
      for (let j = it + 1; j < Math.min(it + 160, U.length); j++) {
        const u = U[j];
        if (/^\s*\(?\s*LOCAL\b|LOCAL DO ESTABELECIMENTO|^\s*_{5,}|REPRESENTANTE LEGAL\s*\/?\s*PROCURADOR|^\s*ANEXO [IVXL]+\s*$|\(LOCAL\)|ASSINATURA DO (RESPONSAVEL|REPRESENTANTE)/.test(u)) break;
        const n = T[j].match(/^\s*(\d{1,2})\s*[)\-.–]\s+(.*)$/), sub = T[j].match(/^\s*([a-z])\)\s+(.*)$/);
        if (n) { cur = { t: n[2] }; out.push(cur); }
        else if (sub && cur) cur.t += ` ${sub[1]}) ${sub[2]}`;
        else if (cur) cur.t += (/-$/.test(cur.t) ? '' : ' ') + T[j].trim();
      }
      const itensD = out.map(o => limpo(o.t)).filter(t => t.length > 15);
      return itensD.length ? { itens: itensD, p: pag(it), anexo: anexo ? 'Anexo ' + anexo : '' } : null;
    };
    const declaracoes = blocoDecl(/MODELO[^.]{0,40}DECLARACOES|^\s*DECLARACOES\s*$|MODELO DE DECLARACAO UNIFICADA|DECLARACAO UNIFICADA/);
    const meepp = blocoDecl(/DECLARACAO DE ENQUADRAMENTO|DECLARACAO DE (MICROEMPRESA|ME\/EPP|CONDICAO DE ME)/);
    // conferência de citações (o modelo do edital às vezes traz erro de digitação na lei)
    const conferir = t => [
      /COMPLEMENTAR N[º°O.]*\s*123\/20(?!06)\d\d/.test(semAc(t)) && 'Cita a LC nº 123 com ano errado: o certo é 123/2006.',
      /INCISOS II E IV DO ART\.? 1/.test(semAc(t)) && 'Trabalho degradante: a base usual são os incisos III e IV do art. 1º da CF (dignidade e valores sociais do trabalho).',
    ].filter(Boolean);
    if (declaracoes) declaracoes.alertas = declaracoes.itens.map(conferir);

    if (!itens.length) avisos.push('Não achei a tabela de itens com quantidade e preço: cadastre os itens à mão.');
    return { campos, itens, exigencias, declaracoes, meepp, avisos };
  }

  /* ════════════════════════════════ 3. PDF GUARDADO (IndexedDB) ════════════════════════════════ */
  const idb = () => new Promise((ok, erro) => { const r = indexedDB.open('imperium-editais', 1); r.onupgradeneeded = () => r.result.createObjectStore('pdf'); r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error); });
  const guardarPDF = async (id, blob) => { const db = await idb(); await new Promise((ok, erro) => { const tx = db.transaction('pdf', 'readwrite'); tx.objectStore('pdf').put(blob, id); tx.oncomplete = ok; tx.onerror = () => erro(tx.error); }); db.close(); };
  const pegarPDF = async id => { const db = await idb(); const v = await new Promise((ok, erro) => { const q = db.transaction('pdf').objectStore('pdf').get(id); q.onsuccess = () => ok(q.result); q.onerror = () => erro(q.error); }); db.close(); return v; };
  async function abrirPagina(id, p) {
    const b = await pegarPDF(id).catch(() => null);
    if (!b) { toast('O PDF deste edital não está guardado neste navegador (foi inserido em outro).'); return; }
    window.open(URL.createObjectURL(b) + (p ? '#page=' + p : ''), '_blank', 'noopener');
  }

  window.IMP_EDITAL = { lerPDF, limpar, analisar, semAc, EXIGENCIAS };

  /* ════════════════════════════════ 4. PÁGINA ════════════════════════════════ */
  const view = document.getElementById('view-edital');
  if (!view) return;
  const $ = (s, r = view) => r.querySelector(s), $$ = (s, r = view) => [...r.querySelectorAll(s)];
  const num = v => (+v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const brl = v => 'R$ ' + num(v);
  const pct1 = v => (+v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
  const hojeISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const dtBR = d => d ? String(d).slice(0, 10).split('-').reverse().join('/') : '—';
  const toast = msg => { const w = document.getElementById('toast-wrap'); if (!w) return; const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; w.appendChild(d); setTimeout(() => d.remove(), 4200); };
  const uteisAntes = (iso, n) => { if (!iso) return ''; const d = new Date(iso + 'T12:00:00'); let k = 0; while (k < n) { d.setDate(d.getDate() - 1); if (d.getDay() % 6) k++; } return d.toISOString().slice(0, 10); };
  const M = () => window.IMP_MODELOS;
  const idEd = () => (String(window.name || '').match(/^ed:(.+)$/) || [])[1] || '';
  const avisarCasca = id => { try { parent !== window && parent.postMessage({ tipo: 'imp-edital-aba', id }, '*'); } catch (e) {} };
  let UI = { lote: 'TODOS', abertos: {} };

  const css = document.createElement('style');
  css.textContent = `
  #view-edital .drop{border:2px dashed var(--bordahi);border-radius:16px;padding:42px 20px;text-align:center;cursor:pointer;transition:.2s;background:rgba(56,189,248,.04)}
  #view-edital .drop.sobre{background:rgba(56,189,248,.12)}#view-edital .drop b{font-size:17px;display:block;margin-bottom:6px}
  #view-edital .prog{height:6px;border-radius:9px;background:var(--bg2);overflow:hidden;margin-top:14px}#view-edital .prog i{display:block;height:100%;background:var(--cy);width:0;transition:width .2s}
  #view-edital .secao{margin-top:16px}#view-edital .secao>h2{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
  #view-edital .grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
  #view-edital .grade .larga{grid-column:1/-1}
  #view-edital textarea{font:13.5px Inter,sans-serif;color:var(--fg);background:var(--bg2);border:1px solid var(--borda);border-radius:9px;padding:8px 10px;resize:vertical;min-height:62px;width:100%}
  #view-edital .fonte{font-size:10.5px;text-transform:none;letter-spacing:0;color:var(--dim);display:flex;gap:6px;align-items:center;margin-top:2px}
  #view-edital .fonte a{color:var(--cy);cursor:pointer;text-decoration:none}#view-edital .fonte.falta{color:var(--am)}
  #view-edital label.preencher input,#view-edital label.preencher textarea{border-color:rgba(251,191,36,.6)}
  #view-edital table.ed td,#view-edital table.ed th{padding:6px 6px;vertical-align:top}
  #view-edital table.ed input{padding:5px 7px;font-size:12.5px;width:100%}#view-edital table.ed td.n{text-align:right;white-space:nowrap}
  #view-edital table.ed input.num{text-align:right}
  #view-edital table.ed input[data-c=nome]{min-width:200px}#view-edital table.ed input[data-c=unidade]{min-width:58px}#view-edital table.ed input[data-c=qtd]{min-width:66px}#view-edital table.ed input[data-c=valorEstimadoUnit],#view-edital table.ed input[data-c=valorPropUnit],#view-edital table.ed input[data-c=custoUnit]{min-width:84px}#view-edital table.ed input[data-c=marca],#view-edital table.ed input[data-c=modelo]{min-width:86px}#view-edital table.ed input[data-c=lote],#view-edital table.ed input[data-c=item]{width:44px}
  #view-edital table.ed tr.fora>td{opacity:.42}   /* na célula: a animação de entrada da linha não apaga o esmaecido */
  #view-edital .rodape-acao{position:sticky;bottom:0;z-index:5;margin-top:18px;background:linear-gradient(180deg,rgba(2,10,18,.86),rgba(2,10,18,.98));border:1px solid var(--bordahi);border-radius:14px;padding:12px 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;backdrop-filter:blur(6px)}
  @media (min-width:760px){#view-edital .rodape-acao{padding-left:84px}}   /* o ícone do Mestre flutua no canto esquerdo */
  #view-edital .rodape-acao .pend{flex:1;min-width:240px;font-size:12.5px;color:var(--dim)}
  #view-edital button.concluir{font-weight:800;padding:12px 22px;font-size:14.5px}
  #view-edital .pecas label{flex-direction:row;align-items:center;gap:10px;text-transform:none;letter-spacing:0;font-size:13.5px;color:var(--fg);padding:8px 10px;border:1px solid var(--borda);border-radius:10px}
  #view-edital .pecas{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}
  #view-edital .pecas .mini{margin-left:auto}
  #view-edital ol.decl li{margin:0 0 8px}#view-edital ol.decl textarea{min-height:52px}
  #view-edital .lista-ed .card{cursor:default}
  html.tema-claro #view-edital .rodape-acao{background:rgba(255,255,255,.96)}`;
  document.head.appendChild(css);

  function emp(s, ed) { return (s.empresas || []).find(e => String(e.id) === String(ed.empresaId || '1')) || (s.empresas || [])[0] || { id: '1', perfil: {} }; }
  function perfilDe(s, ed) { const e = emp(s, ed), Mo = M(); return e.perfil || (Mo && String(e.cnpj) === Mo.PERFIL_GM.cnpj ? Mo.PERFIL_GM : {}); }
  function salvar(fn, redesenhar = true) { const s = ler(), ed = (s.editais || []).find(e => e.id === idEd()); if (!ed) return; fn(ed, s); ed.atualizado = new Date().toISOString(); gravar(s); if (redesenhar) render(); }

  /* ─── tela 1: inserir edital ─── */
  function telaInserir() {
    const s = ler(), eds = (s.editais || []).slice().sort((a, b) => String(b.importado || '').localeCompare(String(a.importado || '')));
    view.innerHTML = `
      <div class="topo"><div><h1>INSERIR EDITAL</h1>
        <p class="sub">Solte o PDF do edital. O cérebro lê, cria uma aba só para ele e já abre o formulário preenchido: você confere, ajusta e clica em <b>Concluir</b> para gerar os documentos.</p></div></div>
      <div class="caixa"><label class="drop" id="drop" tabindex="0"><b>📄 Solte aqui o PDF do edital</b><span class="mini">ou clique para escolher · a leitura acontece no seu navegador, nada é enviado</span>
        <input type="file" id="arq" accept="application/pdf,.pdf" hidden></label>
        <div id="status" class="mini" style="margin-top:10px" role="status"></div><div class="prog" hidden><i></i></div></div>
      <div class="caixa secao lista-ed"><h2>EDITAIS NO CÉREBRO</h2>
        ${eds.length ? `<table><thead><tr><th>Edital</th><th>Órgão</th><th>Objeto</th><th>Sessão</th><th>Situação</th><th></th></tr></thead><tbody>
        ${eds.map(e => `<tr><td><b>${esc(e.numero || '—')}</b></td><td>${esc(e.orgao)}</td><td class="mini">${esc(String(e.objeto || '').slice(0, 110))}</td><td>${dtBR(e.abertura)}</td>
          <td>${e.kit ? `<span class="tag t-ok">Kit gerado ${dtBR(e.kit.geradoEm)}</span>` : e.importado ? '<span class="tag t-am">Formulário em aberto</span>' : '<span class="tag t-dim">Cadastrado à mão</span>'}</td>
          <td><button type="button" class="leve sm" data-abrir="${esc(e.id)}">📑 Abrir aba</button></td></tr>`).join('')}</tbody></table>` : '<div class="vazio">Nenhum edital ainda.</div>'}
      </div>`;
    const drop = $('#drop'), arq = $('#arq');
    drop.onclick = e => { if (e.target !== arq) arq.click(); };
    drop.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); arq.click(); } };
    ['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('sobre'); }));
    ['dragleave', 'drop'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove('sobre'); }));
    drop.addEventListener('drop', e => { const f = e.dataTransfer.files[0]; if (f) importar(f); });
    arq.onchange = () => { if (arq.files[0]) importar(arq.files[0]); };
    $$('[data-abrir]').forEach(b => b.onclick = () => { const s = ler(), ed = s.editais.find(x => x.id === b.dataset.abrir); if (ed) { ed.abaPropria = true; gravar(s); } avisarCasca(b.dataset.abrir); });
  }

  // 23/12: edital escolhido na aba Search → baixa do PNCP e lê aqui
  async function receberDoPNCP() {
    if (idEd() || !window.IMP_PNCP) return;
    let p; try { p = JSON.parse(localStorage.getItem('imperium.pncp.ler') || 'null'); } catch (e) {}
    if (!p || Date.now() - p.t > 120000) return;
    localStorage.removeItem('imperium.pncp.ler');
    if (!$('#status')) render();
    const st = $('#status'); st.textContent = `Baixando "${p.nome}" do PNCP…`;
    try { await importar(await window.IMP_PNCP.baixar(p.url, p.nome), { pncpId: p.pncpId, link: p.link }, p.pncp); }
    catch (e) { $('#status').innerHTML = `<span style="color:var(--am)">Não consegui trazer esse arquivo (${esc(e.message)}).</span> <a href="${esc(p.link)}" target="_blank" rel="noopener">Abrir no PNCP ↗</a>, baixar e soltar o PDF aqui.`; }
  }

  async function importar(file, origem = {}, pncp = null) {
    const st = $('#status'), pr = $('.prog'), barra = $('.prog i');
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') { st.textContent = 'Esse arquivo não é PDF.'; return; }
    st.textContent = `Lendo "${file.name}"…`; pr.hidden = false;
    try {
      const buf = await file.arrayBuffer();
      const paginas = await lerPDF(buf.slice(0), (n, t) => { barra.style.width = Math.round(n / t * 100) + '%'; st.textContent = `Lendo página ${n} de ${t}…`; });
      const chars = paginas.reduce((a, p) => a + p.join('').length, 0);
      const { linhas, cab } = limpar(paginas);
      const A = analisar(linhas, cab);
      if (chars < paginas.length * 60) A.avisos.unshift('O PDF parece escaneado (imagem): quase não tem texto. Preencha os campos à mão.');
      const s = ler(); s.editais = s.editais || [];
      if (pncp) {   // 23/12: completa o que o PDF não deu com o cadastro oficial e acusa divergência entre os dois
        const mil = x => (+x || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }), soma = A.itens.reduce((a, it) => a + it.qtd * it.valorEstimadoUnit, 0), lido = (A.campos.valorEstimado || {}).v || soma;
        ['orgao', 'cnpjOrgao', 'municipio', 'uf', 'objeto', 'abertura', 'horaAbertura'].forEach(k => { if (!(A.campos[k] && A.campos[k].v) && pncp[k]) A.campos[k] = { v: pncp[k], p: 0, trecho: 'cadastro do edital no PNCP' }; });
        if (soma > 0) A.avisos = A.avisos.filter(x => !/^Orçamento sigiloso/.test(x));
        if (pncp.valor && lido && Math.abs(lido - pncp.valor) > pncp.valor * .005) A.avisos.unshift(`Estimado não bate: ${mil(lido)} lido no PDF × ${mil(pncp.valor)} no PNCP. Confira os itens antes de dar preço.`);
        if (pncp.itens && pncp.itens < 100 && A.itens.length !== pncp.itens) A.avisos.unshift(`Itens não batem: ${A.itens.length} lidos no PDF × ${pncp.itens} no PNCP.`);
        if (A.campos.abertura && pncp.abertura && A.campos.abertura.v !== pncp.abertura) A.avisos.unshift(`Data não bate: ${dtBR(A.campos.abertura.v)} no PDF × ${dtBR(pncp.abertura)} no PNCP (pode ter sido remarcada).`);
      }
      const v = k => A.campos[k] ? A.campos[k].v : '';
      const antes = origem.pncpId && s.editais.find(e => e.pncpId === origem.pncpId && !e.importado);   // já estava na Triagem: completa o mesmo edital
      const id = antes ? antes.id : 'edp_' + Date.now().toString(36);
      const ed = {
        id, orgao: v('orgao') || 'Órgão (preencher)', objeto: v('objeto') || '', modalidade: v('modalidade') || 'Pregão Eletrônico', srp: v('srp') === 'Sim',
        meEpp: /COTA|EXCLUSIV/.test(semAc(v('meEppTxt'))), valor: v('valorEstimado') || A.itens.reduce((a, it) => a + it.qtd * it.valorEstimadoUnit, 0),
        abertura: v('abertura') || '', fase: 'analise', decisao: 'Pendente', motivo: '', scores: { obj: 20, hab: 15, log: 12, fin: 9, comp: 6 },
        checklist: A.exigencias.map(x => ({ txt: `${x.nome} (p. ${x.p})`, st: 'at' })), riscos: [],
        numero: v('numero'), processo: v('processo'), cnpjOrgao: v('cnpjOrgao'), municipio: v('municipio'), uf: v('uf'),
        horaAbertura: v('horaAbertura'), criterio: v('criterio'), modoDisputa: v('modoDisputa'), portal: v('portal'), agente: v('agente'),
        meEppTxt: v('meEppTxt'), validadeDias: v('validadeDias') || '', validadeContagem: v('validadeContagem'), prazoEntregaDias: v('prazoEntregaDias') || '', prazoEntregaTipo: v('prazoEntregaTipo'),
        localEntrega: v('localEntrega'), amostra: v('amostra'), visita: v('visita'), garantiaProposta: v('garantiaProposta'), garantiaContrato: v('garantiaContrato'),
        indiceMin: v('indiceMin') || '', capitalMinPct: v('capitalMinPct') || '', atestado: v('atestado'), gatilhoPct: v('gatilhoPct') || '', valorEstimado: v('valorEstimado') || '',
        fontes: Object.fromEntries(Object.entries(A.campos).map(([k, c]) => [k, { p: c.p, trecho: c.trecho }])),
        itens: A.itens, exigencias: A.exigencias, declaracoes: A.declaracoes, meeppModelo: A.meepp, avisos: A.avisos,
        lotesParticipa: [...new Set(A.itens.map(x => x.lote))], empresaId: '1', abaPropria: true,
        importado: new Date().toISOString(), arquivo: { nome: file.name, paginas: paginas.length, bytes: file.size },
      };
      Object.assign(ed, origem);
      if (antes) { ['decisao', 'motivo', 'riscos'].forEach(k => { ed[k] = antes[k]; }); if (antes.fase !== 'triagem') ed.fase = antes.fase; s.editais = s.editais.filter(e => e !== antes); }
      s.editais.unshift(ed); gravar(s);
      await guardarPDF(id, new Blob([buf], { type: 'application/pdf' })).catch(() => toast('Não consegui guardar o PDF neste navegador; os links de página não vão abrir.'));
      st.textContent = `Pronto: ${Object.keys(A.campos).length} campos, ${A.itens.length} itens e ${A.exigencias.length} exigências achados. Abrindo a aba do edital…`;
      avisarCasca(id);
      if (parent === window) { window.name = 'ed:' + id; render(); }
    } catch (e) {
      console.error(e); pr.hidden = true;
      const rede = /leitor de PDF/.test(String(e.message || ''));   // 22/12: falha de internet ≠ PDF ruim
      st.innerHTML = rede ? `<span style="color:var(--am)">${esc(e.message)}</span>`
        : `<span style="color:var(--rose)">Não consegui ler esse PDF (${esc(e.message || e)}).</span> Se ele for imagem escaneada ou protegido, cadastre o edital na aba Editais.`;
    }
  }

  /* ─── tela 2: formulário do edital ─── */
  const CAMPOS = [
    ['orgao', 'Órgão / entidade contratante', 'text', 'larga'], ['cnpjOrgao', 'CNPJ do órgão'], ['municipio', 'Município'], ['uf', 'UF'],
    ['modalidade', 'Modalidade'], ['numero', 'Nº do edital / pregão'], ['processo', 'Nº do processo'], ['srp', 'Registro de preços', 'sn'],
    ['objeto', 'Objeto', 'area', 'larga'],
    ['abertura', 'Data da sessão', 'date'], ['horaAbertura', 'Hora', 'time'], ['criterio', 'Critério de julgamento'], ['modoDisputa', 'Modo de disputa'],
    ['portal', 'Portal / sistema'], ['agente', 'Agente de contratação / pregoeiro'], ['meEppTxt', 'Participação ME/EPP', 'text', 'larga'],
    ['validadeDias', 'Validade da proposta (dias)', 'number'], ['validadeContagem', 'Contagem da validade'], ['prazoEntregaDias', 'Prazo de entrega (dias)', 'number'], ['prazoEntregaTipo', 'Dias corridos / úteis'],
    ['localEntrega', 'Local de entrega', 'text', 'larga'], ['amostra', 'Amostra'], ['visita', 'Visita técnica'], ['garantiaProposta', 'Garantia de proposta'], ['garantiaContrato', 'Garantia contratual'],
    ['indiceMin', 'Índices LG/LC/SG mínimos', 'number'], ['capitalMinPct', 'Capital/PL mínimo (% estimado)', 'number'], ['gatilhoPct', 'Indício de inexequibilidade (%)', 'number'], ['valorEstimado', 'Valor estimado total (R$)', 'number'],
    ['atestado', 'Atestado exigido', 'area', 'larga'],
  ];
  const OBRIG = ['orgao', 'numero', 'processo', 'objeto', 'abertura'];
  const PERFIL_EDIT = [['razao', 'Razão social'], ['cnpj', 'CNPJ'], ['ie', 'Inscrição estadual'], ['rua', 'Endereço'], ['bairro', 'Bairro'], ['cidadeUf', 'Cidade/UF'], ['cep', 'CEP'],
    ['rep', 'Representante legal'], ['repCpf', 'CPF do representante'], ['repRg', 'RG do representante'], ['assinCargo', 'Cargo na assinatura'], ['email', 'E-mail'], ['fones', 'Telefones'],
    ['banco', 'Banco'], ['agencia', 'Agência'], ['conta', 'Conta'], ['regime', 'Enquadramento (texto)']];

  function situacaoDoc(d, sessao) {
    if (!d) return ['Falta no cofre', 't-rs'];
    const h = hojeISO();
    if (d.classe === 'irregular') return ['Irregular', 't-rs'];
    if (d.validade && d.validade < h) return ['Vencida', 't-rs'];
    if (d.validade && sessao && d.validade < sessao) return ['Vence antes da sessão', 't-am'];
    if (d.classe === 'atencao') return ['Atenção', 't-am'];
    return ['Em dia', 't-ok'];
  }
  function docsDoCofre(s, ed) { const e = emp(s, ed); return (s.documentos || []).filter(d => String(d.emp || '1') === String(e.id)); }
  function casarDoc(s, ed, x, todos) {
    const docs = docsDoCofre(s, ed);
    if (x.docId) return docs.find(d => d.id === x.docId) || null;
    const def = EXIGENCIAS.find(e => e[0] === x.id); if (!def) return null;
    if (x.id === 'indices') { const ix = indicesEmpresa(s, ed); if (ix) return { id: '__indices', nome: `Declaração de índices financeiros ${ix.exercicio || ''} (gerada no kit)`, emissor: 'GM + contadora', emissao: hojeISO(), validade: '', classe: 'ok' }; }
    const cands = docs.filter(d => def[4].test(semAc(`${d.nome} ${d.obs || ''}`)));
    // atestado: o mais parecido com o objeto/itens do edital ("mochilas" → atestado de mochilas)
    const alvo = new Set(semAc(`${ed.objeto || ''} ${(ed.itens || []).map(i => i.nome).join(' ')}`).split(/[^A-Z]+/).filter(w => w.length > 4).map(w => w.replace(/S$/, '')));
    const parece = d => x.id !== 'atestado' ? 0 : semAc(`${d.nome} ${d.obs || ''}`).split(/[^A-Z]+/).filter(w => w.length > 4 && alvo.has(w.replace(/S$/, ''))).length;
    const ano = d => +((String(d.nome).match(/\b(20\d\d)\b/g) || []).pop() || 0);   // "Balanço … Exercício 2025" vence o de 2024
    const rank = d => { const [st] = situacaoDoc(d, ed.abertura); return [st === 'Em dia' || st === 'Atenção' ? 0 : st === 'Vence antes da sessão' ? 1 : 2, -parece(d), -ano(d), -(Date.parse(d.validade || d.emissao || '') || 0)]; };
    const cmp = (a, b) => { const ra = rank(a), rb = rank(b); for (let k = 0; k < ra.length; k++) if (ra[k] !== rb[k]) return ra[k] - rb[k]; return 0; };
    return todos ? cands.sort(cmp) : cands.sort(cmp)[0] || null;
  }
  function indicesEmpresa(s, ed) {
    const e = emp(s, ed), base = e.indices || (window.__IMP_DOCS && String(e.id) === '1' ? window.__IMP_DOCS.indices : null);
    if (!base) return null;
    const x = k => +base[k] || 0, d = (a, b) => b ? Math.round(a / b * 100) / 100 : 0;
    return { ...base, LG: d(x('ac') + x('rlp'), x('pc') + x('elp')), LC: d(x('ac'), x('pc')), SG: d(x('at'), x('pc') + x('elp')) };
  }
  function contas(ed) {
    const lot = new Set(ed.lotesParticipa || []), its = (ed.itens || []).filter(it => lot.has(it.lote));
    const est = its.reduce((a, it) => a + (+it.qtd || 0) * (+it.valorEstimadoUnit || 0), 0), prop = its.reduce((a, it) => a + (+it.qtd || 0) * (+it.valorPropUnit || 0), 0);
    const gat = +ed.gatilhoPct || 50;
    const abaixo = its.filter(it => +it.valorPropUnit && +it.valorEstimadoUnit && it.valorPropUnit < it.valorEstimadoUnit * gat / 100);
    const acima = its.filter(it => +it.valorPropUnit && +it.valorEstimadoUnit && it.valorPropUnit > it.valorEstimadoUnit + 0.001);
    const semPreco = its.filter(it => !(+it.valorPropUnit));
    return { its, est, prop, gat, abaixo, acima, semPreco };
  }
  function pecasPadrao(ed, s) {
    const c = contas(ed), e = emp(s, ed);
    const meepp = /ME|EPP/.test(String(e.enq || '')) || /ME\/EPP|MICROEMPRESA|PEQUENO PORTE/.test(semAc(perfilDe(s, ed).regime || ''));
    return { proposta: true, declaracoes: true, meepp: meepp && (ed.meEpp || !!ed.meeppModelo || /COTA|EXCLUSIV|ME\/EPP/.test(semAc(ed.meEppTxt))), indices: !!ed.indiceMin || (ed.exigencias || []).some(x => x.id === 'indices' && !x.na),
      relacao: true, exequib: c.abaixo.length > 0 };
  }
  function pendencias(ed, s) {
    const p = [], c = contas(ed), P = perfilDe(s, ed);
    OBRIG.forEach(k => { if (!String(ed[k] ?? '').trim()) p.push(['b', `Campo "${CAMPOS.find(x => x[0] === k)[1]}" vazio`]); });
    ['razao', 'cnpj', 'rep', 'repCpf'].forEach(k => { if (!String(P[k] || '').trim()) p.push(['b', `Empresa: "${PERFIL_EDIT.find(x => x[0] === k)[1]}" vazio`]); });
    if (!c.its.length) p.push(['b', 'Nenhum item nos lotes marcados']);
    if (c.semPreco.length) p.push(['b', `${c.semPreco.length} item(ns) sem o nosso preço`]);
    if (c.acima.length) p.push(['b', `${c.acima.length} item(ns) acima do valor estimado (proposta é desclassificada)`]);
    if (c.abaixo.length) p.push(['a', `${c.abaixo.length} item(ns) abaixo de ${c.gat}% do estimado: vai a planilha de exequibilidade`]);
    if ((ed.pecas || {}).exequib && c.its.some(it => !(+it.custoUnit))) p.push(['b', 'Planilha de exequibilidade marcada, mas há item sem o nosso custo (coluna "Nosso custo unit.")']);
    (ed.exigencias || []).filter(x => x.exigido && !x.na && x.grupo !== 'Cadastros').forEach(x => { const d = casarDoc(s, ed, x), [st] = situacaoDoc(d, ed.abertura); if (st !== 'Em dia' && st !== 'Atenção') p.push([st === 'Falta no cofre' || st === 'Vencida' || st === 'Irregular' ? 'b' : 'a', `${x.nome}: ${st.toLowerCase()}`]); });
    const ix = indicesEmpresa(s, ed);
    if (+ed.indiceMin && ix && [ix.LG, ix.LC, ix.SG].some(v => v <= +ed.indiceMin)) p.push(['a', `Índice ≤ ${ed.indiceMin}: o edital pede capital/PL mínimo de ${ed.capitalMinPct || '?'}% do estimado`]);
    if (ed.abertura && ed.abertura < hojeISO()) p.push(['a', 'A data da sessão já passou']);
    return p;
  }

  function campoHTML(ed, [k, rot, tipo = 'text', cls = '']) {
    const f = (ed.fontes || {})[k], v = ed[k], vazio = v === '' || v == null;
    const fonte = f && !f.p ? '<span class="fonte">✓ do cadastro no PNCP</span>' : f ? `<span class="fonte">✓ achado na <a data-pag="${f.p}" title="${esc(f.trecho)}">p. ${f.p}</a></span>` : ed.importado ? `<span class="fonte falta">◌ não achei no edital: preencher</span>` : '';
    const ctl = tipo === 'area' ? `<textarea data-f="${k}" rows="3">${esc(v)}</textarea>`
      : tipo === 'sn' ? `<select data-f="${k}"><option value="true" ${v === true || v === 'Sim' ? 'selected' : ''}>Sim</option><option value="false" ${v === true || v === 'Sim' ? '' : 'selected'}>Não</option></select>`
      : `<input data-f="${k}" type="${tipo}" value="${esc(v)}" ${tipo === 'number' ? 'step="any" min="0"' : ''}>`;
    return `<label class="${cls} ${vazio && OBRIG.includes(k) ? 'preencher' : ''}">${rot}${OBRIG.includes(k) ? ' *' : ''}${ctl}${fonte}</label>`;
  }

  function render() {
    const s = ler(), ed = (s.editais || []).find(e => e.id === idEd());
    if (!ed) return telaInserir();
    const Mo = M(), P = perfilDe(s, ed), c = contas(ed), pend = pendencias(ed, s);
    if (!ed.pecas) ed.pecas = pecasPadrao(ed, s);
    const lotes = [...new Set((ed.itens || []).map(x => x.lote))].sort();
    const loteSel = lotes.includes(UI.lote) ? UI.lote : 'TODOS';
    const itensVis = (ed.itens || []).map((it, i) => ({ it, i })).filter(({ it }) => loteSel === 'TODOS' || it.lote === loteSel);
    const ix = indicesEmpresa(s, ed), docs = docsDoCofre(s, ed);
    const imp = ed.abertura ? uteisAntes(ed.abertura, 3) : '';
    const diasSessao = ed.abertura ? Math.round((Date.parse(ed.abertura) - Date.parse(hojeISO())) / 864e5) : null;
    const decl = (ed.declaracoesEdit || (ed.declaracoes ? ed.declaracoes.itens : Mo.DECL_PADRAO.map(x => x[1])));
    const declAlertas = !ed.declaracoesEdit && ed.declaracoes ? ed.declaracoes.alertas || [] : [];
    const PECAS = [['proposta', 'Proposta comercial', 'layout GM aprovado (PE 071)'], ['declaracoes', 'Declarações', ed.declaracoes ? `modelo do edital (${ed.declaracoes.anexo || 'anexo'}, p. ${ed.declaracoes.p})` : 'padrão Lei 14.133 (edital sem modelo)'],
      ['meepp', 'Declaração de enquadramento ME/EPP', ed.meeppModelo ? `${ed.meeppModelo.anexo || 'anexo'} do edital, p. ${ed.meeppModelo.p}` : 'LC 123/2006'], ['indices', 'Declaração de índices financeiros', ix ? `LG ${num(ix.LG)} · LC ${num(ix.LC)} · SG ${num(ix.SG)}` : 'preencha os índices da empresa'],
      ['relacao', 'Relação de documentos de habilitação', 'cofre × exigências do edital'], ['exequib', 'Planilha de exequibilidade', c.abaixo.length ? `${c.abaixo.length} item(ns) abaixo de ${c.gat}%` : `nenhum item abaixo de ${c.gat}%`]];

    view.innerHTML = `
      <div class="topo"><div><span class="frente">EDITAL INSERIDO · ${esc(ed.arquivo ? ed.arquivo.nome : 'cadastro manual')}${ed.arquivo ? ` · ${ed.arquivo.paginas} págs.` : ''}</span>
        <h1>${esc(ed.modalidade || 'EDITAL')} ${esc(ed.numero || '')}</h1>
        <p class="sub">${esc(ed.orgao)}${ed.municipio ? ` · ${esc(ed.municipio)}${ed.uf ? '/' + esc(ed.uf) : ''}` : ''}</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${ed.importado ? `<button type="button" class="leve" data-pag="1">📄 Ver o PDF do edital</button>` : ''}<button type="button" class="leve" id="btEditais">Ver na aba Editais</button></div></div>
      <div class="kpis">
        <div class="kpi"><small>Sessão</small><b style="font-size:20px">${dtBR(ed.abertura)}${ed.horaAbertura ? ' ' + esc(ed.horaAbertura) : ''}</b><span class="mini">${diasSessao == null ? 'preencher' : diasSessao >= 0 ? `faltam ${diasSessao} dia(s)` : 'já passou'}</span></div>
        <div class="kpi"><small>Impugnar / esclarecer até</small><b style="font-size:20px;color:var(--am)">${dtBR(imp)}</b><span class="mini">3 dias úteis antes (art. 164)</span></div>
        <div class="kpi"><small>Estimado (lotes marcados)</small><b>${brl(c.est)}</b></div>
        <div class="kpi"><small>Nossa proposta</small><b style="color:${c.acima.length ? 'var(--rose)' : 'var(--teal)'}">${brl(c.prop)}</b><span class="mini">${c.est ? pct1(c.prop / c.est * 100) + ' do estimado' : ''}</span></div>
        <div class="kpi"><small>Pendências</small><b style="color:${pend.some(x => x[0] === 'b') ? 'var(--rose)' : pend.length ? 'var(--am)' : 'var(--teal)'}">${pend.length}</b></div>
      </div>
      ${(ed.avisos || []).length ? `<div class="caixa" style="border-color:var(--am)">${ed.avisos.map(a => `<div class="mini">⚠ ${esc(a)}</div>`).join('')}</div>` : ''}

      <div class="caixa secao"><h2>1 · DADOS DO EDITAL <span class="mini">✓ = lido no PDF (clique na página para conferir) · ◌ = preencher</span></h2>
        <div class="grade">${CAMPOS.map(x => campoHTML(ed, x)).join('')}</div></div>

      <div class="caixa secao"><h2>2 · ITENS E NOSSOS PREÇOS <span style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="mini">Vou disputar:</span>${lotes.map(l => `<label class="mini" style="flex-direction:row;gap:4px;align-items:center"><input type="checkbox" data-lote-part="${esc(l)}" ${(ed.lotesParticipa || []).includes(l) ? 'checked' : ''}> Lote ${esc(l)}</label>`).join('')}</span></h2>
        ${lotes.length > 1 ? `<div class="subabas">${[...lotes, 'TODOS'].map(l => `<button type="button" data-ver-lote="${esc(l)}" class="${loteSel === l ? 'on' : ''}">${l === 'TODOS' ? 'Todos os lotes' : 'Lote ' + esc(l)}</button>`).join('')}</div>` : ''}
        <div style="overflow:auto"><table class="ed"><thead><tr><th style="width:52px">Lote</th><th style="width:48px">Item</th><th>Descrição</th><th style="width:66px">Unid.</th><th style="width:84px">Qtd.</th><th style="width:108px">Estimado unit.</th><th style="width:112px">Nosso preço unit.</th><th style="width:100px">Nosso custo unit.</th><th style="width:96px">Marca</th><th style="width:96px">Modelo</th><th style="width:118px">Total nosso</th><th style="width:70px">% est.</th><th style="width:34px"></th></tr></thead><tbody>
        ${itensVis.map(({ it, i }) => {
          const part = (ed.lotesParticipa || []).includes(it.lote), pc = +it.valorEstimadoUnit ? (+it.valorPropUnit || 0) / it.valorEstimadoUnit * 100 : 0;
          const cor = !+it.valorPropUnit ? 'var(--dim)' : pc > 100 ? 'var(--rose)' : pc < c.gat ? 'var(--am)' : 'var(--teal)';
          return `<tr class="${part ? '' : 'fora'}"><td><input data-it="${i}" data-c="lote" value="${esc(it.lote)}"></td><td><input data-it="${i}" data-c="item" value="${esc(it.item)}"></td>
          <td><input data-it="${i}" data-c="nome" value="${esc(it.nome)}"><div class="mini" style="margin-top:3px">${it.spec ? `<a data-spec="${i}" style="cursor:pointer;color:var(--cy)">${UI.abertos[i] ? '▾' : '▸'} especificação do TR${it.specP ? ` (p. ${it.specP})` : ''}</a>` : `<a data-spec="${i}" style="cursor:pointer;color:var(--am)">▸ sem especificação: colar do TR</a>`}${it.confere ? ' · <span title="quantidade × preço = total da tabela">✓ conferido</span>' : ''}${it.p ? ` · <a data-pag="${it.p}" style="cursor:pointer;color:var(--cy)">p. ${it.p}</a>` : ''}</div>
            ${UI.abertos[i] ? `<textarea data-it="${i}" data-c="spec" rows="5" style="margin-top:4px">${esc(it.spec)}</textarea>` : ''}</td>
          <td><input data-it="${i}" data-c="unidade" value="${esc(it.unidade)}"></td><td><input class="num" data-it="${i}" data-c="qtd" type="number" min="0" step="any" value="${esc(it.qtd)}"></td>
          <td><input class="num" data-it="${i}" data-c="valorEstimadoUnit" type="number" min="0" step="0.01" value="${esc(it.valorEstimadoUnit)}"></td>
          <td><input class="num" data-it="${i}" data-c="valorPropUnit" type="number" min="0" step="0.01" value="${esc(it.valorPropUnit || '')}" placeholder="0,00" style="border-color:${cor}"></td>
          <td><input class="num" data-it="${i}" data-c="custoUnit" type="number" min="0" step="0.01" value="${esc(it.custoUnit || '')}" placeholder="0,00" title="Custo por unidade sem tributos (vai na planilha de exequibilidade)"></td>
          <td><input data-it="${i}" data-c="marca" value="${esc(it.marca)}" placeholder="PRÓPRIA"></td><td><input data-it="${i}" data-c="modelo" value="${esc(it.modelo)}" placeholder="PRÓPRIO"></td>
          <td class="n" data-tot="${i}">${brl((+it.qtd || 0) * (+it.valorPropUnit || 0))}</td><td class="n" data-pct="${i}" style="color:${cor}">${+it.valorPropUnit ? pct1(pc) : '—'}</td>
          <td><button type="button" class="leve sm" data-del-it="${i}" title="Tirar item">✕</button></td></tr>`;
        }).join('') || '<tr><td colspan="13" class="vazio">Nenhum item lido: adicione abaixo.</td></tr>'}
        </tbody></table></div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center"><button type="button" class="leve sm" id="addItem">+ Item</button>
          <label class="mini" style="flex-direction:row;gap:6px;align-items:center">Preço = estimado −<input id="desc" type="number" min="0" max="90" step="0.5" value="${esc(UI.desc || 10)}" style="width:70px">%</label><button type="button" class="leve sm" id="aplDesc">Aplicar nos itens sem preço</button>
          <span class="mini" style="margin-left:auto">Sem preço não sai proposta. Preço acima do estimado desclassifica; abaixo de ${c.gat}% gera planilha de exequibilidade.</span></div></div>

      <div class="caixa secao"><h2>3 · HABILITAÇÃO EXIGIDA × NOSSO COFRE <span class="mini">documento oficial vai no original (só o cofre aponta qual)</span></h2>
        <table class="ed"><thead><tr><th>Grupo</th><th>Exigência do edital</th><th>Onde</th><th>Documento do cofre</th><th>Validade</th><th>Situação</th><th style="width:60px">N/A</th></tr></thead><tbody>
        ${(ed.exigencias || []).map((x, i) => {
          const d = casarDoc(s, ed, x), [st, cls] = x.na ? ['Não se aplica', 't-dim'] : situacaoDoc(d, ed.abertura);
          return `<tr class="${x.na ? 'fora' : ''}"><td class="mini">${esc(x.grupo)}</td><td><b>${esc(x.nome)}</b><div class="mini" title="${esc(x.trecho)}">${esc(String(x.trecho || '').slice(0, 120))}${String(x.trecho || '').length > 120 ? '…' : ''}</div></td>
            <td>${x.p ? `<a data-pag="${x.p}" style="cursor:pointer;color:var(--cy)">p. ${x.p}</a>` : '—'}</td>
            <td><select data-exig="${i}" style="max-width:300px"><option value="">${d && !x.docId ? '(automático) ' + esc(String(d.nome).slice(0, 60)) : '— escolher —'}</option>${docs.map(o => `<option value="${esc(o.id)}" ${x.docId === o.id ? 'selected' : ''}>${esc(String(o.nome).slice(0, 70))}</option>`).join('')}</select>
              ${d && d.arquivo ? ` <a href="${esc(encodeURI(d.arquivo))}" target="_blank" rel="noopener" title="Abrir o documento">📄</a>` : ''}</td>
            <td class="mini">${d ? (d.validade ? dtBR(d.validade) : 'indeterminada') : '—'}</td><td><span class="tag ${cls}">${esc(st)}</span></td>
            <td><input type="checkbox" data-na="${i}" ${x.na ? 'checked' : ''} title="Marcar se a exigência não se aplica à empresa"></td></tr>`;
        }).join('') || '<tr><td colspan="7" class="vazio">Nenhuma exigência lida.</td></tr>'}</tbody></table>
        <form id="addExig" style="display:flex;gap:8px;margin-top:8px"><input name="nome" placeholder="+ Outra exigência do edital…" style="flex:1" required><button class="leve sm">Adicionar</button></form></div>

      <div class="caixa secao"><h2>4 · QUALIFICAÇÃO ECONÔMICO-FINANCEIRA</h2>
        <div class="grade">
          ${[['ac', 'Ativo circulante'], ['rlp', 'Realizável a longo prazo'], ['pc', 'Passivo circulante'], ['elp', 'Passivo não circulante'], ['at', 'Ativo total'], ['exercicio', 'Exercício']].map(([k, r]) => `<label>${r}<input data-ix="${k}" type="number" step="any" value="${esc(ix ? ix[k] : '')}"></label>`).join('')}
        </div>
        <p class="mini" style="margin-top:10px">${ix ? `LG <b>${num(ix.LG)}</b> · LC <b>${num(ix.LC)}</b> · SG <b>${num(ix.SG)}</b> ${+ed.indiceMin ? ([ix.LG, ix.LC, ix.SG].every(v => v > +ed.indiceMin) ? `<span class="tag t-ok">atende (> ${num(ed.indiceMin)})</span>` : `<span class="tag t-am">não atende: comprovar capital/PL ≥ ${ed.capitalMinPct || '?'}% do estimado = ${brl(c.est * (+ed.capitalMinPct || 0) / 100)}</span>`) : ''}` : 'Sem balanço da empresa: preencha os valores acima (vêm do balanço do último exercício).'}${ix && ix.fonte ? ` · fonte: ${esc(ix.fonte)}` : ''}</p></div>

      <div class="caixa secao"><h2>5 · DECLARAÇÕES ${ed.declaracoes && !ed.declaracoesEdit ? `<span class="mini">texto do ${esc(ed.declaracoes.anexo || 'anexo')} do edital, <a data-pag="${ed.declaracoes.p}" style="cursor:pointer;color:var(--cy)">p. ${ed.declaracoes.p}</a></span>` : ed.declaracoesEdit ? '<span class="mini">editadas por você</span>' : '<span class="mini">edital sem modelo: padrão da Lei 14.133/2021</span>'}</h2>
        <ol class="decl">${decl.map((t, i) => `<li><textarea data-decl="${i}" rows="2">${esc(t)}</textarea>${(declAlertas[i] || []).map(a => `<div class="mini" style="color:var(--am)">⚠ ${esc(a)} <a data-corrigir="${i}" style="cursor:pointer;color:var(--cy)">corrigir</a></div>`).join('')}<button type="button" class="leve sm" data-del-decl="${i}" style="margin-top:4px">✕ tirar</button></li>`).join('')}</ol>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="leve sm" id="addDecl">+ Declaração</button>${ed.declaracoesEdit ? `<button type="button" class="leve sm" id="voltaDecl">↺ Voltar ao texto ${ed.declaracoes ? 'do edital' : 'padrão'}</button>` : ''}</div></div>

      <div class="caixa secao"><h2>6 · EMPRESA QUE VAI PARTICIPAR <select id="selEmp" style="max-width:340px">${(s.empresas || []).map(e => `<option value="${esc(e.id)}" ${String(e.id) === String(ed.empresaId || '1') ? 'selected' : ''}>${esc(e.nome || (e.perfil || {}).razao || 'Empresa')}</option>`).join('')}</select></h2>
        <p class="mini" style="margin:0 0 10px">Mudar aqui muda o cadastro da empresa (vale para todos os editais).</p>
        <div class="grade">${PERFIL_EDIT.map(([k, r]) => `<label class="${!String(P[k] || '').trim() && ['razao', 'cnpj', 'rep', 'repCpf'].includes(k) ? 'preencher' : ''}">${r}<input data-pf="${k}" value="${esc(P[k] || '')}"></label>`).join('')}</div></div>

      <div class="caixa secao"><h2>7 · DOCUMENTOS QUE O CÉREBRO VAI GERAR <span class="mini">todos no layout GM · 👁 = prévia</span></h2>
        <div class="pecas">${PECAS.map(([k, n, d]) => `<label><input type="checkbox" data-peca="${k}" ${ed.pecas[k] ? 'checked' : ''}><span><b>${n}</b><br><span class="mini">${esc(d)}</span></span><button type="button" class="leve sm mini" data-ver="${k}">👁</button></label>`).join('')}</div></div>

      <div class="rodape-acao"><div class="pend">${pend.length ? pend.slice(0, 4).map(([t, m]) => `<div style="color:${t === 'b' ? 'var(--rose)' : 'var(--am)'}">${t === 'b' ? '✕' : '!'} ${esc(m)}</div>`).join('') + (pend.length > 4 ? `<div>+ ${pend.length - 4} pendência(s)</div>` : '') : '<div style="color:var(--teal)">✓ Tudo preenchido: pode concluir.</div>'}
        ${ed.kit ? `<div>Último kit: ${dtBR(ed.kit.geradoEm)} (${ed.kit.pecas.length} documentos)</div>` : ''}</div>
        <button type="button" class="ok concluir" id="concluir">✓ Concluir e gerar documentos</button></div>`;
    ligar(ed);
  }

  let tSalvar = null;
  function ligar(ed) {
    $$('[data-pag]').forEach(a => a.onclick = () => abrirPagina(ed.id, +a.dataset.pag));
    $('#btEditais').onclick = () => { try { parent.document.querySelector('nav.abas button[data-aba="dinheiro"]').click(); } catch (e) {} };
    // campos do edital: grava a cada tecla (sem redesenhar), redesenha ao sair do campo
    $$('[data-f]').forEach(el => {
      const valor = () => el.tagName === 'SELECT' ? el.value === 'true' : el.type === 'number' ? (el.value === '' ? '' : +el.value) : el.value;
      el.oninput = () => { clearTimeout(tSalvar); tSalvar = setTimeout(() => salvar(e => { e[el.dataset.f] = valor(); if (el.dataset.f === 'valorEstimado') e.valor = valor(); }, false), 350); };
      el.onchange = () => { clearTimeout(tSalvar); salvar(e => { e[el.dataset.f] = valor(); if (el.dataset.f === 'srp') e.srp = valor(); if (el.dataset.f === 'meEppTxt') e.meEpp = /COTA|EXCLUSIV/.test(semAc(el.value)); }); };
    });
    $$('[data-it]').forEach(el => {
      const i = +el.dataset.it, c = el.dataset.c, valor = () => el.type === 'number' ? +el.value || 0 : el.value;
      el.oninput = () => {
        clearTimeout(tSalvar); tSalvar = setTimeout(() => salvar(e => { e.itens[i][c] = valor(); }, false), 350);
        if (c === 'valorPropUnit' || c === 'qtd') {   // conta da linha na hora
          const row = el.closest('tr'), q = +row.querySelector('[data-c="qtd"]').value || 0, vp = +row.querySelector('[data-c="valorPropUnit"]').value || 0, ve = +row.querySelector('[data-c="valorEstimadoUnit"]').value || 0;
          $(`[data-tot="${i}"]`).textContent = brl(q * vp); $(`[data-pct="${i}"]`).textContent = vp && ve ? pct1(vp / ve * 100) : '—';
        }
      };
      el.onchange = () => { clearTimeout(tSalvar); salvar(e => { e.itens[i][c] = valor(); if (c === 'lote' && !(e.lotesParticipa || []).includes(valor())) e.lotesParticipa = [...(e.lotesParticipa || []), valor()]; }); };
    });
    $$('[data-spec]').forEach(a => a.onclick = () => { UI.abertos[a.dataset.spec] = !UI.abertos[a.dataset.spec]; render(); });
    $$('[data-lote-part]').forEach(cb => cb.onchange = () => salvar(e => { const l = cb.dataset.lotePart, set = new Set(e.lotesParticipa || []); cb.checked ? set.add(l) : set.delete(l); e.lotesParticipa = [...set].sort(); e.pecas = null; }));
    $$('[data-ver-lote]').forEach(b => b.onclick = () => { UI.lote = b.dataset.verLote; render(); });
    $$('[data-del-it]').forEach(b => b.onclick = () => salvar(e => e.itens.splice(+b.dataset.delIt, 1)));
    $('#addItem').onclick = () => salvar(e => { const l = UI.lote !== 'TODOS' ? UI.lote : (e.lotesParticipa || [])[0] || '01'; const n = e.itens.filter(x => x.lote === l).length + 1; e.itens.push({ lote: l, item: String(n).padStart(2, '0'), nome: '', unidade: 'UNID', qtd: 1, valorEstimadoUnit: 0, valorPropUnit: 0, custoUnit: 0, marca: '', modelo: '', spec: '' }); if (!(e.lotesParticipa || []).includes(l)) e.lotesParticipa = [...(e.lotesParticipa || []), l]; });
    $('#desc').oninput = ev => { UI.desc = +ev.target.value || 0; };
    $('#aplDesc').onclick = () => salvar(e => { const k = 1 - (+$('#desc').value || 0) / 100, lot = new Set(e.lotesParticipa || []); let n = 0; e.itens.forEach(it => { if (lot.has(it.lote) && !(+it.valorPropUnit) && +it.valorEstimadoUnit) { it.valorPropUnit = Math.floor(it.valorEstimadoUnit * k * 100) / 100; n++; } }); toast(`${n} item(ns) com preço = estimado − ${$('#desc').value}%. Confira a margem na aba Exequibilidade.`); });
    $$('[data-exig]').forEach(sl => sl.onchange = () => salvar(e => { e.exigencias[+sl.dataset.exig].docId = sl.value; }));
    $$('[data-na]').forEach(cb => cb.onchange = () => salvar(e => { e.exigencias[+cb.dataset.na].na = cb.checked; }));
    $('#addExig').onsubmit = ev => { ev.preventDefault(); const n = ev.target.nome.value.trim(); if (n) salvar(e => e.exigencias.push({ id: 'manual' + Date.now(), grupo: 'Outros', nome: n, p: null, trecho: 'incluída à mão', exigido: true, docId: '', na: false })); };
    $$('[data-ix]').forEach(el => el.onchange = () => {
      const s = ler(), e = s.editais.find(x => x.id === ed.id), em = emp(s, e);
      em.indices = { ...(em.indices || (window.__IMP_DOCS && String(em.id) === '1' ? window.__IMP_DOCS.indices : {}) || {}), [el.dataset.ix]: el.dataset.ix === 'exercicio' ? el.value : +el.value || 0 };
      gravar(s); render();
    });
    const decls = () => $$('[data-decl]').map(t => t.value);
    $$('[data-decl]').forEach(t => t.oninput = () => { clearTimeout(tSalvar); tSalvar = setTimeout(() => salvar(e => { e.declaracoesEdit = decls(); }, false), 400); });
    $$('[data-del-decl]').forEach(b => b.onclick = () => salvar(e => { const d = decls(); d.splice(+b.dataset.delDecl, 1); e.declaracoesEdit = d; }));
    $('#addDecl').onclick = () => salvar(e => { e.declaracoesEdit = [...decls(), '']; });
    const vd = $('#voltaDecl'); if (vd) vd.onclick = () => salvar(e => { delete e.declaracoesEdit; });
    $$('[data-corrigir]').forEach(a => a.onclick = () => salvar(e => {
      const d = decls(), i = +a.dataset.corrigir;
      d[i] = d[i].replace(/(Complementar\s*n[º°o.]*\s*123\/)20(?!06)\d\d/gi, '$12006').replace(/incisos II e IV do art\.? ?1º/gi, 'incisos III e IV do art. 1º');
      e.declaracoesEdit = d;
    }));
    $('#selEmp').onchange = ev => salvar(e => { e.empresaId = ev.target.value; e.pecas = null; });
    $$('[data-pf]').forEach(el => el.onchange = () => { const s = ler(), e = s.editais.find(x => x.id === ed.id), em = emp(s, e); em.perfil = { ...(em.perfil || perfilDe(s, e)), [el.dataset.pf]: el.value }; gravar(s); render(); });
    $$('[data-peca]').forEach(cb => cb.onchange = () => salvar(e => { e.pecas = { ...(e.pecas || pecasPadrao(e, ler())), [cb.dataset.peca]: cb.checked }; }));
    $$('[data-ver]').forEach(b => b.onclick = ev => { ev.preventDefault(); const s = ler(), e = s.editais.find(x => x.id === ed.id), pc = gerarPeca(b.dataset.ver, e, s); if (pc) M().abrir(pc.html, pc.nome); });
    $('#concluir').onclick = () => concluir(ed.id);
  }

  /* ─── documentos ─── */
  function ctxBase(e, s) {
    const P = perfilDe(s, e), lot = new Set(e.lotesParticipa || []);
    const itens = (e.itens || []).filter(it => lot.has(it.lote)).map(it => ({ ...it, valorPropUnit: +it.valorPropUnit || 0 }));
    return { P, itens };
  }
  function gerarPeca(k, e, s) {
    const Mo = M(), { P, itens } = ctxBase(e, s), ref = `${e.modalidade || 'Pregão Eletrônico'} nº ${e.numero || ''}`;
    const editalCtx = { destinatario: String(e.orgao || '').toUpperCase(), comissao: e.agente ? `AGENTE DE CONTRATAÇÃO: ${String(e.agente).toUpperCase()}` : 'AGENTE DE CONTRATAÇÃO / COMISSÃO DE CONTRATAÇÃO', objeto: String(e.objeto || '').toUpperCase(),
      objetoCurto: e.objeto, orgaoLongo: e.orgao, municipio: e.municipio ? `${e.municipio}${e.uf ? '/' + e.uf : ''}` : '', modalidade: e.modalidade, validadeContagem: e.validadeContagem, insumos: '', conformidade: '' };
    if (k === 'proposta') return { nome: `Proposta comercial · ${ref}`, html: Mo.proposta({ numero: e.numero, processo: e.processo, itens, loteSel: 'TODOS', prazoEntregaDias: +e.prazoEntregaDias || 30, validadeDias: +e.validadeDias || 60, perfil: P, edital: editalCtx }) };
    if (k === 'declaracoes') {
      const itensD = (e.declaracoesEdit || (e.declaracoes ? e.declaracoes.itens : Mo.DECL_PADRAO.map(x => x[1]))).filter(t => String(t).trim());
      return { nome: `Declarações · ${ref}`, html: Mo.declaracoesEdital({ perfil: P, numero: e.numero, processo: e.processo, modalidade: e.modalidade, orgao: e.orgao, objeto: e.objeto, itens: itensD, anexo: !e.declaracoesEdit && e.declaracoes ? e.declaracoes.anexo : '' }) };
    }
    if (k === 'meepp') {
      const em = emp(s, e);
      return { nome: `Declaração ME/EPP · ${ref}`, html: Mo.declaracaoMeEpp({ perfil: P, numero: e.numero, modalidade: e.modalidade, orgao: e.orgao, porte: /^ME$/.test(String(em.enq || '').trim()) ? 'ME' : 'EPP', anexo: e.meeppModelo ? e.meeppModelo.anexo : '', extras: [] }) };
    }
    if (k === 'indices') { const ix = indicesEmpresa(s, e); if (!ix) { toast('Preencha os números do balanço na seção 4.'); return null; } return { nome: `Declaração de índices · ${ref}`, html: Mo.declaracaoIndices({ ...ix, perfil: P }) }; }
    if (k === 'relacao') {
      const GR = { Jurídica: '01', Fiscal: '02', Econômica: '03', Técnica: '04', Outros: '05' }, cont = {}, docs = [];
      (e.exigencias || []).filter(x => x.exigido && !x.na && x.grupo !== 'Cadastros').forEach(x => {
        const d = casarDoc(s, e, x), [st] = situacaoDoc(d, e.abertura); if (!d || ['Vencida', 'Irregular'].includes(st)) return;
        const g = GR[x.grupo] || '05';
        // "balanço dos dois últimos exercícios": entram os dois mais recentes do cofre
        const lista = x.id === 'balanco' && !x.docId && /DOIS (ULTIMOS|EXERCICIOS)/.test(semAc(x.trecho)) ? casarDoc(s, e, x, true).slice(0, 2) : [d];
        lista.forEach(dd => { cont[g] = (cont[g] || 0) + 1; docs.push({ codigo: `${g}.${String(cont[g]).padStart(2, '0')}`, nome: `${x.nome} — ${String(dd.nome).replace(/^[\d.]+ · /, '')}`, emissor: dd.emissor || '', emissao: dd.emissao, validade: dd.validade, classe: 'ok', situacao: st }); });
      });
      return { nome: `Relação de documentos · ${ref}`, html: Mo.relacaoDocumentos({ perfil: P, docs, pastas: { '01': '01 - HABILITAÇÃO JURÍDICA', '02': '02 - REGULARIDADE FISCAL, SOCIAL E TRABALHISTA', '03': '03 - QUALIFICAÇÃO ECONÔMICO-FINANCEIRA', '04': '04 - QUALIFICAÇÃO TÉCNICA', '05': '05 - OUTROS DOCUMENTOS' }, interna: false, dataRef: hojeISO(), titulo2: `${ref}${e.processo ? ' · Processo nº ' + e.processo : ''} · ${e.orgao || ''}` }) };
    }
    if (k === 'exequib') {
      const its = itens.map(it => ({ ...it, composicao: Mo.composicaoPadrao({ ...it, custoUnit: +it.custoUnit || 0 }) }));   // custo = o digitado; nada estimado por conta própria
      return { nome: `Exequibilidade · ${ref}`, html: Mo.exequibilidade({ numero: e.numero, processo: e.processo, itens: its, loteSel: 'TODOS', prazoEntregaDias: +e.prazoEntregaDias || 30, validadeDias: +e.validadeDias || 60, aliqTributos: 6.5, perfil: P, gatilhoPct: +e.gatilhoPct || 50,
        edital: { ...editalCtx, normaInexeq: e.gatilhoPct ? `Edital (${e.gatilhoPct}%) · Lei nº 14.133/2021, art. 59` : 'IN SEGES/ME nº 73/2022, art. 34 (50%) · Lei nº 14.133/2021, art. 59' } }) };
    }
    return null;
  }

  function kitHTML(e, pecas) {
    const dados = JSON.stringify(pecas.map(p => ({ nome: p.nome, html: p.html }))).replace(/</g, '\\u003c');
    return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>KIT · ${esc(e.modalidade)} ${esc(e.numero)} · ${esc(e.orgao)}</title>
<style>@page{size:A4;margin:8mm 10mm}*{box-sizing:border-box}body{margin:0;background:#e5e7eb;font:14px Arial,sans-serif;color:#0f172a}
.topo{position:sticky;top:0;z-index:9;background:#0f172a;color:#e2e8f0;padding:14px 18px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.topo b{font-size:15px}.topo button,.item button{background:#22c55e;color:#04210f;border:0;border-radius:7px;padding:9px 14px;font-weight:700;cursor:pointer}
.lista{max-width:900px;margin:18px auto;display:grid;gap:10px;padding:0 12px}.item{background:#fff;border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 1px 6px rgba(0,0,0,.12)}
.item span{flex:1}.item small{color:#64748b;display:block}.item button{background:#1e3a5f;color:#fff}
.doc{break-after:page}.doc:last-child{break-after:auto}
@media print{.topo,.lista{display:none}body{background:#fff}}</style></head><body>
<div class="topo"><b>KIT DO EDITAL · ${esc(e.modalidade)} ${esc(e.numero)} · ${esc(e.orgao)}</b><span style="opacity:.8">${pecas.length} documentos no layout GM · gerado em ${dtBR(hojeISO())}</span>
<button id="tudo" style="margin-left:auto">🖨 Salvar o kit completo (PDF único)</button></div>
<div class="lista">${pecas.map((p, i) => `<div class="item"><span><b>${i + 1}. ${esc(p.nome)}</b><small>abre sozinho para salvar em PDF separado (o portal costuma pedir um arquivo por documento)</small></span><button data-i="${i}">Abrir e salvar</button></div>`).join('')}
<div class="item" style="background:#fef3c7"><span><b>Documentos oficiais (certidões, contrato social, balanço, atestados)</b><small>vão no ORIGINAL, do cofre: veja a "Relação de documentos" e a seção 3 do formulário.</small></span></div></div>
<div id="docs"></div>
<script>(function(){var D=${dados};
var docs=document.getElementById('docs');
D.forEach(function(p){var d=new DOMParser().parseFromString(p.html,'text/html');var css=[].map.call(d.querySelectorAll('style'),function(s){return s.textContent}).join('\\n').replace(/@page\\s*\\{[^}]*\\}/g,'').replace(/(^|[}\\s,])body(?=[\\s{,.:])/g,'$1:host').replace(/(^|[}\\s,])html(?=[\\s{,.:])/g,'$1:host');
var h=document.createElement('div');h.className='doc';docs.appendChild(h);var r=h.attachShadow({mode:'open'});r.innerHTML='<style>'+css+'\\n.no-print,.barra{display:none!important}:host{display:block}</style>'+d.body.innerHTML;});
document.getElementById('tudo').onclick=function(){window.print()};
[].forEach.call(document.querySelectorAll('[data-i]'),function(b){b.onclick=function(){var w=window.open('','_blank');if(!w){alert('Libere pop-ups para abrir o documento.');return}w.document.open();w.document.write(D[+b.dataset.i].html);w.document.close()}});
})();<\/script></body></html>`;
  }

  function concluir(id) {
    const s = ler(), e = (s.editais || []).find(x => x.id === id); if (!e) return;
    const pend = pendencias(e, s), bloq = pend.filter(x => x[0] === 'b');
    const fazer = () => {
      const s2 = ler(), e2 = s2.editais.find(x => x.id === id), pc = e2.pecas || pecasPadrao(e2, s2);
      const pecas = Object.keys(pc).filter(k => pc[k]).map(k => gerarPeca(k, e2, s2)).filter(Boolean);
      if (!pecas.length) { toast('Marque ao menos um documento na seção 7.'); return; }
      const w = window.open('', '_blank');
      if (!w) { toast('O navegador bloqueou a janela do kit: libere pop-ups para o IMPERIUM.'); return; }
      w.document.open(); w.document.write(kitHTML(e2, pecas)); w.document.close();
      e2.kit = { geradoEm: new Date().toISOString(), pecas: pecas.map(p => p.nome), pendencias: pendencias(e2, s2).map(x => x[1]) };
      if (e2.fase === 'triagem') e2.fase = 'analise';
      gravar(s2); render(); toast(`Kit gerado: ${pecas.length} documento(s). Salve cada um em PDF ou o kit completo.`);
    };
    if (!bloq.length) return fazer();
    // diálogo próprio (sem confirm() do navegador)
    const fundo = document.createElement('div');
    fundo.style.cssText = 'position:fixed;inset:0;z-index:99;background:rgba(2,6,13,.72);display:flex;align-items:center;justify-content:center;padding:20px';
    fundo.innerHTML = `<div class="caixa" role="dialog" aria-modal="true" aria-labelledby="dlgT" style="max-width:560px;width:100%;border-color:var(--rose)"><h2 id="dlgT">Ainda há ${bloq.length} pendência(s) que derrubam a proposta</h2>
      <ul class="mini" style="margin:8px 0 14px;padding-left:18px">${bloq.map(x => `<li>${esc(x[1])}</li>`).join('')}</ul>
      <p class="mini">Gerar agora sai com esses campos em branco ou com o problema. Melhor corrigir antes de enviar.</p>
      <div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="leve" id="dlgVolta">Voltar e corrigir</button><button type="button" class="alerta" id="dlgGera">Gerar assim mesmo</button></div></div>`;
    document.body.appendChild(fundo);
    const fechar = () => { fundo.remove(); $('#concluir') && $('#concluir').focus(); };
    fundo.querySelector('#dlgVolta').onclick = fechar; fundo.onclick = ev => { if (ev.target === fundo) fechar(); };
    fundo.querySelector('#dlgGera').onclick = () => { fundo.remove(); fazer(); };
    fundo.addEventListener('keydown', ev => { if (ev.key === 'Escape') fechar(); });
    fundo.querySelector('#dlgVolta').focus();
  }

  window.IMP_EDITAL.render = render;
  window.IMP_EDITAL.gerarPeca = (k, id) => { const s = ler(), e = s.editais.find(x => x.id === id); return e ? gerarPeca(k, e, s) : null; };
  window.IMP_EDITAL.kitHTML = (id, ks) => { const s = ler(), e = s.editais.find(x => x.id === id); return kitHTML(e, ks.map(k => gerarPeca(k, e, s)).filter(Boolean)); };
  addEventListener('storage', ev => { if (ev.key === KEY && !view.contains(document.activeElement)) render(); });
  render();
  receberDoPNCP();
  addEventListener('storage', ev => { if (ev.key === 'imperium.pncp.ler' && ev.newValue) receberDoPNCP(); });
})();
