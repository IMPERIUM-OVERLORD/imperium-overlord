/* 23/12/2026: cliente único do PNCP (abas Search e Prospecção).
   1º caminho: busca por palavra do portal (/api/search), que olha TODOS os editais abertos, inclusive o texto dos itens.
   2º caminho (se o 1º falhar): API de consulta, página a página. Ela limita a velocidade (HTTP 429), então a leitura é parcial e a tela avisa.
   Antes: a Search lia 4 páginas (200 de ~17 mil editais) e só depois filtrava a palavra. */
(() => {
  const RAIZ = 'https://www.pncp.gov.br', POR_TERMO = 300;
  const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // singular/plural do português: compara palavra inteira ("ti" não casa com "licitação")
  const raiz = w => w.length < 4 ? w : w.replace(/(oes|aes)$/, 'ao').replace(/ais$/, 'al').replace(/eis$/, 'el').replace(/([rz])es$/, '$1').replace(/ns$/, 'm').replace(/s$/, '');
  const VAZIAS = new Set('a o as os e de da do das dos em para com por no na'.split(' '));
  const palavras = t => (norm(t).match(/[a-z0-9]+/g) || []).filter(w => !VAZIAS.has(w)).map(raiz);
  const termos = q => String(q || '').split(/[,;]+/).map(x => x.trim()).filter(Boolean);
  const casa = (termo, texto) => { const T = new Set(palavras(texto)), p = palavras(termo); return p.length > 0 && p.every(w => T.has(w)); };
  const agora = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);

  // ramos do cartão CNPJ da GM: vestuário/malharia, papelaria, esportivos, informática, impressão, painéis/letreiros, limpeza predial
  const RAMO_GM = ['uniforme', 'fardamento', 'camiseta', 'camisa', 'vestuário', 'malha', 'jaleco', 'mochila', 'estojo', 'bolsa', 'caderno', 'agenda', 'papelaria', 'material escolar', 'kit escolar', 'material de expediente', 'material esportivo', 'artigo esportivo', 'troféu', 'medalha', 'brinde', 'banner', 'letreiro', 'comunicação visual', 'material gráfico', 'suprimento de informática', 'equipamento de informática', 'limpeza predial'];

  async function pegar(url, ms = 25000) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
    try {
      const r = await fetch(url, { signal: c.signal });
      if (r.status === 204) return null;
      if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
      return await r.json();
    } catch (e) { throw e.name === 'AbortError' ? new Error('o PNCP demorou demais') : e; }
    finally { clearTimeout(t); }
  }
  const link = r => `${RAIZ}/app/editais/${r.cnpj}/${r.ano}/${r.seq}`;
  const montar = (r, d) => ({ ...r, ...d, pncpId: `${r.cnpj}-${r.ano}-${r.seq}`, link: link(r), meEpp: /exclusiv[^.]{0,60}(me\b|epp|microempresa|pequeno porte)|cota reservada/i.test(d.objeto) });
  const doPortal = x => montar({ cnpj: x.orgao_cnpj, ano: +x.ano, seq: +x.numero_sequencial }, {
    orgao: x.orgao_nome || 'Órgão', municipio: x.municipio_nome || '', uf: x.uf || '', objeto: String(x.description || '').replace(/^\[[^\]]*\]\s*-\s*/, ''),
    modalidade: x.modalidade_licitacao_nome || '', srp: !!x.srp, valor: +x.valor_total_estimado || 0, sigiloso: !!x.indicador_orcamento_sigiloso,
    abertura: String(x.data_fim_vigencia || ''), numero: x.title || '', ativo: x.situacao_id === '1' && !x.cancelado });
  const daConsulta = c => { const o = c.orgaoEntidade || {}, u = c.unidadeOrgao || {}; return montar({ cnpj: o.cnpj, ano: c.anoCompra, seq: c.sequencialCompra }, {
    orgao: o.razaoSocial || 'Órgão', municipio: u.municipioNome || '', uf: u.ufSigla || '', objeto: String(c.objetoCompra || '').replace(/^\[[^\]]*\]\s*-\s*/, ''),
    modalidade: c.modalidadeNome || '', srp: !!c.srp, valor: +c.valorTotalEstimado || 0, sigiloso: false,
    abertura: String(c.dataEncerramentoProposta || ''), numero: c.numeroCompra ? 'Edital nº ' + c.numeroCompra : '', ativo: c.situacaoCompraId === 1, esfera: o.esferaId }); };

  /* f: { q, uf: 'PA' ou 'PA|BA', mod, esfera, ate: 'AAAA-MM-DD' } → { itens, total, cortado, parcial, fonte } */
  async function buscar(f, andar = () => {}) {
    const ts = termos(f.q), mapa = new Map(); let total = 0, cortado = false;
    const juntar = (x, t, exigeTexto) => {
      const noObjeto = t ? casa(t, x.objeto) : false;
      if (exigeTexto && !noObjeto) return;
      const v = mapa.get(x.pncpId) || { ...x, termos: [], noObjeto: false };
      if (t && !v.termos.includes(t)) v.termos.push(t);
      v.noObjeto = v.noObjeto || noObjeto; mapa.set(x.pncpId, v);
    };
    const pedir = async (q, t, exigeTexto) => {
      const p = new URLSearchParams({ tipos_documento: 'edital', status: 'recebendo_proposta', ordenacao: 'relevancia', q, pagina: 1, tam_pagina: POR_TERMO });
      if (f.uf) p.set('ufs', f.uf); if (f.mod) p.set('modalidades', f.mod); if (f.esfera) p.set('esferas', f.esfera);
      const j = await pegar(`${RAIZ}/api/search/?${p}`);
      if (!j || !Array.isArray(j.items)) throw new Error('resposta inesperada da busca');
      if (!exigeTexto) { total += +j.total || 0; if (j.total > j.items.length) cortado = true; }
      j.items.map(doPortal).forEach(x => juntar(x, t, exigeTexto));
    };
    try {
      andar('Procurando em todos os editais abertos do PNCP…');
      if (!ts.length) await pedir('', '');
      for (const t of ts) {
        if (ts.length > 1) andar(`Procurando "${t}"… (${ts.indexOf(t) + 1} de ${ts.length})`);
        // expressão: pede a frase exata e completa com a variação de plural conferida no objeto
        if (palavras(t).length > 1) { await pedir(`"${t.replace(/"/g, '')}"`, t); await pedir(t, t, true); }
        else await pedir(t, t);
      }
      return fechar([...mapa.values()], f, { total, cortado, parcial: '', fonte: 'portal' });
    } catch (e) { return consulta(f, ts, andar, e); }
  }

  async function consulta(f, ts, andar, motivo) {
    const API = RAIZ + '/api/consulta/v1/contratacoes/proposta', MAX = 20, achados = new Map(), ufs = f.uf ? f.uf.split('|') : [''];
    let lidas = 0, paginas = 0, parou = '';
    const ate = (f.ate || agora().slice(0, 10)).replaceAll('-', '');
    fora: for (const uf of ufs) {
      for (let pag = 1, tot = 1; pag <= tot; pag++) {
        if (lidas >= MAX) { parou = 'limite'; paginas += pag === 1 ? 0 : tot - pag + 1; break fora; }
        andar(`Busca rápida fora do ar. Lendo página a página… ${lidas + 1}`);
        const p = new URLSearchParams({ dataFinal: ate, pagina: pag, tamanhoPagina: 50 }); if (uf) p.set('uf', uf); if (f.mod) p.set('codigoModalidadeContratacao', f.mod);
        let j;
        try { j = await pegar(`${API}?${p}`); } catch (e) {
          if (!lidas) throw new Error(/fetch/i.test(e.message) ? 'o PNCP não respondeu agora' : e.message);
          parou = e.message; paginas += tot - pag + 1; break fora;
        }
        if (!j) break; tot = j.totalPaginas || 1; lidas++; paginas++;
        for (const c of (j.data || [])) { const x = daConsulta(c), t = ts.filter(k => casa(k, x.objeto + ' ' + x.orgao)); if ((ts.length && !t.length) || (f.esfera && x.esfera !== f.esfera)) continue; achados.set(x.pncpId, { ...x, termos: t, noObjeto: t.length > 0 }); }
      }
    }
    return fechar([...achados.values()], f, { total: achados.size, cortado: false, fonte: 'consulta', parcial: parou ? `li ${lidas} de ${Math.max(paginas, lidas)}${parou === 'limite' && ufs.length > 1 ? ' ou mais' : ''} páginas` : '', motivo: String(motivo && motivo.message || '') });
  }
  // só o que ainda dá para disputar: situação ativa e prazo aberto até a data escolhida
  function fechar(itens, f, r) {
    const h = agora(), vivos = itens.filter(x => x.ativo && x.abertura.slice(0, 16) > h);
    const noPrazo = f.ate ? vivos.filter(x => x.abertura.slice(0, 10) <= f.ate) : vivos;
    return { ...r, itens: noPrazo, parados: itens.length - vivos.length, depois: vivos.length - noPrazo.length };
  }
  const base = r => `${RAIZ}/api/pncp/v1/orgaos/${r.cnpj}/compras/${r.ano}/${r.seq}`;
  const itens = async r => (await pegar(`${base(r)}/itens?pagina=1&tamanhoPagina=100`)) || [];
  const arquivos = async r => ((await pegar(`${base(r)}/arquivos`)) || []).filter(a => a.statusAtivo !== false);
  async function baixar(url, nome) {
    if (!String(url).startsWith(RAIZ + '/')) throw new Error('endereço fora do PNCP');
    const c = new AbortController(), t = setTimeout(() => c.abort(), 90000);
    try {
      const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status);
      const b = await r.arrayBuffer(), m = new TextDecoder('latin1').decode(b.slice(0, 1024));
      if (!m.includes('%PDF')) throw new Error(m.startsWith('PK') || m.startsWith('Rar') ? 'o arquivo é um pacote compactado (ZIP/RAR), não um PDF' : 'o arquivo não é um PDF');
      return new File([b], /\.pdf$/i.test(nome) ? nome : nome + '.pdf', { type: 'application/pdf' });
    } finally { clearTimeout(t); }
  }
  window.IMP_PNCP = { buscar, itens, arquivos, baixar, casa, termos, norm, RAMO_GM };
})();
