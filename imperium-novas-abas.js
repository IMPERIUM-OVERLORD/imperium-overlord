/* Novas abas IMPERIUM OVERLORD: Prop. Readequada, Exequibilidade (Dec. 2970/2023) e Garimpo */
(() => {
  // 22/12/2026: abrir a especificação do TR = texto na largura toda (pauta de caderno) e os valores do item logo abaixo dele.
  // Move as próprias células (inputs com eventos ligados) para a linha de baixo e devolve ao fechar.
  window.rqSpec = bt => {
    const trA = bt.closest('tr'), trS = trA.nextElementSibling, abrir = trS.hidden;
    const desc = trA.children[1];
    if (abrir) {
      const trC = document.createElement('tr'); trC.className = 'rq-vals';
      const rot = document.createElement('td'); rot.colSpan = 2; rot.innerHTML = '<span class="mini">Valores do item</span>'; trC.appendChild(rot);
      [...trA.children].slice(2).forEach(td => trC.appendChild(td));
      desc.colSpan = 7; trS.hidden = false; trS.after(trC);
    } else {
      const trC = trS.nextElementSibling;
      if (trC && trC.classList.contains('rq-vals')) { [...trC.children].slice(1).forEach(td => trA.appendChild(td)); trC.remove(); }
      desc.colSpan = 1; trS.hidden = true;
    }
    trA.classList.toggle('rq-aberto', abrir); bt.setAttribute('aria-expanded', String(abrir));
  };
  const KEY = 'imperium.v2.state';
  const PE071 = {"edital": {"id": "ed_remanso_071", "numero": "071/2026", "processo": "187/2026", "orgao": "Prefeitura Municipal de Remanso / BA · Fundo Municipal de Educação", "cnpjOrgao": "31.058.259/0001-17", "portal": "www.portaldecompraspublicas.com.br", "modalidade": "Pregão Eletrônico SRP", "criterio": "Menor Preço por Lote", "disputa": "Aberto e Fechado (intervalo R$ 100,00)", "abertura": "2026-12-10", "objeto": "Confecção de mochilas, estojos, cadernos e agendas escolares personalizados para distribuição gratuita aos alunos da rede municipal de ensino de Remanso/BA.", "valorTotalGlobal": 1465692.74, "validadeDias": 60, "prazoEntregaDias": 25, "prazoReadequadaHoras": 2, "prazoAmostrasDiasUteis": 5, "gatilhoInexequibilidadePct": 75, "decretoInexequibilidade": "Decreto Municipal nº 2970/2023 (item 10.3.1)", "srp": true, "meEpp": true}, "empresaModelo": {"razaoSocial": "G M ESTUMANO COMERCIO LTDA", "cnpj": "41.452.284/0001-34", "ie": "15.754.374-9", "endereco": "Rua Avertano Rocha, nº 192, Campina, Belém/PA, CEP 66.023-120", "email": "licitacoesle2021@gmail.com", "telefone": "(91) 98027-3820 / (91) 98567-0302", "representante": "Glaucia Estumano de Almeida", "rg": "0000000", "cpf": "123.456.789-09", "cargo": "Sócia Proprietária (OAB/PA 00000)", "banco": "Caixa Econômica Federal", "agencia": "0000", "conta": "000.000.000-0 (Op. 0000)"}, "validacaoLayout": [{"campo": "Identificação da Proponente e CNPJ", "status": "COMPATIVEL", "obs": "CNPJ 41.452.284/0001-34 e dados da representante presentes. Corrigir OCR no corpo: IE '15.754.374-S' -> '15.754.374-9', endereço 'nº 1S2' -> 'Nº 192' e padronizar e-mail único (licitacoesle2021@gmail.com)."}, {"campo": "Referência ao Pregão e Objeto", "status": "AJUSTAR", "obs": "Pregão 071/2026 e Proc. 187/2026 corretos, porém o preâmbulo menciona 'execução dos serviços'; ajustar para 'fornecimento/confecção de bens' conforme Edital."}, {"campo": "Tabela de Itens (Lote/Item/Modelo/Marca/Qtd/Unid/Unit/Total)", "status": "COMPATIVEL", "obs": "Colunas completas e compatíveis com o Anexo II. Para Lotes 01, 03 e 04, replicar a mesma estrutura com as quantidades e marcas/modelos."}, {"campo": "Prazo de Entrega (Declaração nº 5)", "status": "INCOMPATIVEL", "obs": "CRÍTICO: Proposta GM declara '30 dias corridos', mas o TR (itens 3.2 e 6.4.2) exige no máximo 25 dias corridos. Corrigir antes do envio!"}, {"campo": "Exequibilidade (<75% · Decreto Municipal 2970/2023)", "status": "ALERTA", "obs": "Lote 02 ofertado por R$ 132.999,88 (56,86% do estimado R$ 233.918,88). Abaixo do piso de 75% (R$ 175.439,16): manter Planilha pág. 56 + NFs/cotações prontas para diligência de 2h."}, {"campo": "Validade da Proposta e Dados Bancários", "status": "COMPATIVEL", "obs": "Validade de 60 dias e CEF Ag 0000 CC 000.000.000-0 Op. 0000 presentes. Corrigir grafia 'CAIXA ECONOMECA' -> 'Caixa Econômica Federal'."}, {"campo": "Declarações e Reserva de Cargos (Declaração nº 12)", "status": "AJUSTAR", "obs": "Declaração 12 cita Constituição do Pará; adequar também à Lei Federal nº 14.133/2021 (Anexo III) para Remanso/BA."}, {"campo": "Assinatura Digital e PDF Pesquisável", "status": "COMPATIVEL", "obs": "Assinatura ICP-Brasil válida (Lei 14.063/2020, item 6.12). Incluir campo explícito 'Cargo' conforme Anexo II e exportar em PDF pesquisável (Res. TCM/BA 1.383/2019)."}], "lotes": [{"lote": "01", "tipo": "Ampla Participação", "estimado": 702176.28}, {"lote": "02", "tipo": "Cota Reservada MEI/ME/EPP", "estimado": 233918.88}, {"lote": "03", "tipo": "Ampla Participação", "estimado": 397234.9}, {"lote": "04", "tipo": "Cota Reservada MEI/ME/EPP", "estimado": 132362.68}], "itens": [{"lote": "01", "item": "01", "nome": "Mochila com rodas", "unidade": "Und", "qtd": 2264, "qtdMin": 1132, "valorEstimadoUnit": 127.83, "valorPropUnit": 127.83, "custoUnit": 64.0, "marca": "PRÓPRIA", "modelo": "PRÓPRIO", "spec": "Poliéster 1200 Pantone 17-5102 TPG >=600g/m² (ABNT NBR 10591:2008) + PVC, 400x290x135mm, 4 compartimentos + 2 bolsos laterais spacer 150g/m², zíper 08, carrinho alumínio 400mm. Exige amostra + laudo ABNT/ASTM."}, {"lote": "01", "item": "02", "nome": "Mochila Escolar", "unidade": "Und", "qtd": 3121, "qtdMin": 1561, "valorEstimadoUnit": 89.31, "valorPropUnit": 89.31, "custoUnit": 39.5, "marca": "PRÓPRIA", "modelo": "PRÓPRIO", "spec": "Poliéster 1200 Pantone 17-5102 TPG >=600g/m² + PVC, 460x300x140mm, 4 compartimentos + 2 bolsos laterais spacer 150g/m², zíper 08, alças S almofadadas. Exige amostra + laudo ABNT/ASTM."}, {"lote": "01", "item": "03", "nome": "Estojo Escolar", "unidade": "Und", "qtd": 5385, "qtdMin": 2693, "valorEstimadoUnit": 24.89, "valorPropUnit": 24.89, "custoUnit": 8.6, "marca": "PRÓPRIA", "modelo": "PRÓPRIO", "spec": "Poliéster 1200 Pantone 17-5102 TPG >=600g/m² + PVC, 7,5x21x7,5cm, zíper nº 06, layout personalizado frontal. Exige amostra + laudo ABNT NBR 10591:2008 / ASTM D1424."}, {"lote": "02", "item": "01", "nome": "Mochila com rodas (Cota ME/EPP)", "unidade": "Und", "qtd": 754, "qtdMin": 377, "valorEstimadoUnit": 127.83, "valorPropUnit": 81.54, "custoUnit": 64.0, "marca": "PRÓPRIA", "modelo": "PRÓPRIO", "spec": "Poliéster 1200 >=600g/m² + PVC, carrinho alumínio, zíper 08, tela spacer, forro 50g/m². Ofertado GM: R$ 81,54 (63,79% do estimado). Exige amostra + laudo."}, {"lote": "02", "item": "02", "nome": "Mochila Escolar (Cota ME/EPP)", "unidade": "Und", "qtd": 1040, "qtdMin": 520, "valorEstimadoUnit": 89.31, "valorPropUnit": 50.0, "custoUnit": 39.5, "marca": "PRÓPRIA", "modelo": "PRÓPRIO", "spec": "Poliéster 1200 >=600g/m² + PVC, 460x300x140mm, spacer 150g/m², forro 50g/m². Ofertado GM: R$ 50,00 (55,98% do estimado). Exige amostra + laudo."}, {"lote": "02", "item": "03", "nome": "Estojo Escolar (Cota ME/EPP)", "unidade": "Und", "qtd": 1794, "qtdMin": 897, "valorEstimadoUnit": 24.89, "valorPropUnit": 10.88, "custoUnit": 8.6, "marca": "PRÓPRIA", "modelo": "PRÓPRIO", "spec": "Poliéster 1200 >=600g/m² + PVC, 7,5x21x7,5cm, zíper nº 06. Ofertado GM: R$ 10,88 (43,71% do estimado — atenção máxima diligência!). Exige amostra + laudo."}, {"lote": "03", "item": "01", "nome": "Caderno de Desenho com Espiral", "unidade": "Und", "qtd": 5967, "qtdMin": 2984, "valorEstimadoUnit": 11.43, "valorPropUnit": 11.43, "custoUnit": 6.5, "marca": "", "modelo": "", "spec": "Espiral fio grosso, 80 fls offset 75g/m² lisas, 29,5x20cm fechado, capa/contracapa duplex 250g 4 cores CMYK personalizada."}, {"lote": "03", "item": "02", "nome": "Caderno Universitário 200 fls – 10 Mat", "unidade": "Und", "qtd": 2687, "qtdMin": 1344, "valorEstimadoUnit": 21.35, "valorPropUnit": 21.35, "custoUnit": 12.2, "marca": "", "modelo": "", "spec": "200 fls úteis offset >=56g/m², capa dura papelão >=750g/m² + couchê 115g/m² 4x0, guarda 100g/m², coil lock 1,20mm, NBR 15733."}, {"lote": "03", "item": "03", "nome": "Caderno Universitário 240 fls – 12 Mat", "unidade": "Und", "qtd": 3734, "qtdMin": 1867, "valorEstimadoUnit": 24.45, "valorPropUnit": 24.45, "custoUnit": 14.0, "marca": "", "modelo": "", "spec": "240 fls úteis offset >=56g/m², capa dura papelão >=750g/m² + couchê 115g/m², guarda 120g/m², coil lock 1,20mm, NBR 15733."}, {"lote": "03", "item": "04", "nome": "Caderno Brochurão com 96 fls", "unidade": "Und", "qtd": 5010, "qtdMin": 2505, "valorEstimadoUnit": 16.6, "valorPropUnit": 16.6, "custoUnit": 9.4, "marca": "", "modelo": "", "spec": "Costurado 96 fls offset >=56g/m², capa dura papelão >=750g/m² + couchê 115g/m² + UV/plastificação, guarda 120g/m², NBR 15733, FSC ou CERFLOR obrigatório."}, {"lote": "03", "item": "05", "nome": "Agenda Escolar", "unidade": "Und", "qtd": 3518, "qtdMin": 1759, "valorEstimadoUnit": 27.63, "valorPropUnit": 27.63, "custoUnit": 15.8, "marca": "", "modelo": "", "spec": "Diária 21x15cm, capa dura couchê 150g CMYK + laminação brilho, 200 págs offset 63g, 12 divisórias couchê 115g, espiral transparente + elástico."}, {"lote": "04", "item": "01", "nome": "Caderno de Desenho com Espiral (Cota ME/EPP)", "unidade": "Und", "qtd": 1989, "qtdMin": 995, "valorEstimadoUnit": 11.43, "valorPropUnit": 11.43, "custoUnit": 6.5, "marca": "", "modelo": "", "spec": "Mesmas especificações do Lote 03 Item 01 (cota exclusiva MEI/ME/EPP)."}, {"lote": "04", "item": "02", "nome": "Caderno Universitário 200 fls – 10 Mat (Cota ME/EPP)", "unidade": "Und", "qtd": 895, "qtdMin": 448, "valorEstimadoUnit": 21.35, "valorPropUnit": 21.35, "custoUnit": 12.2, "marca": "", "modelo": "", "spec": "Mesmas especificações do Lote 03 Item 02 (cota exclusiva MEI/ME/EPP)."}, {"lote": "04", "item": "03", "nome": "Caderno Universitário 240 fls – 12 Mat (Cota ME/EPP)", "unidade": "Und", "qtd": 1244, "qtdMin": 622, "valorEstimadoUnit": 24.45, "valorPropUnit": 24.45, "custoUnit": 14.0, "marca": "", "modelo": "", "spec": "Mesmas especificações do Lote 03 Item 03 (cota exclusiva MEI/ME/EPP)."}, {"lote": "04", "item": "04", "nome": "Caderno Brochurão com 96 fls (Cota ME/EPP)", "unidade": "Und", "qtd": 1670, "qtdMin": 835, "valorEstimadoUnit": 16.6, "valorPropUnit": 16.6, "custoUnit": 9.4, "marca": "", "modelo": "", "spec": "Mesmas especificações do Lote 03 Item 04 + FSC/CERFLOR (cota exclusiva MEI/ME/EPP)."}, {"lote": "04", "item": "05", "nome": "Agenda Escolar (Cota ME/EPP)", "unidade": "Und", "qtd": 1172, "qtdMin": 586, "valorEstimadoUnit": 27.63, "valorPropUnit": 27.63, "custoUnit": 15.8, "marca": "", "modelo": "", "spec": "Mesmas especificações do Lote 03 Item 05 (cota exclusiva MEI/ME/EPP)."}], "docExigencias": [{"grupo": "Jurídica", "nome": "Contrato Social Consolidado / Registro Comercial / CCMEI", "clausula": "Item 7.1 TR", "assinalado": true, "matchAny": ["contrato social", "ccmei", "registro comercial"]}, {"grupo": "Jurídica", "nome": "RG/CPF ou Procuração do Representante Legal", "clausula": "Item 6.9 / 7.1 TR", "assinalado": true, "matchAny": ["rg/cpf", "procuracao", "representante legal", "identidade"]}, {"grupo": "Fiscal", "nome": "Cartão CNPJ Ativo", "clausula": "Item 7.2, I TR", "assinalado": true, "matchAny": ["cartao cnpj", "cadastro nacional da pessoa juridica"]}, {"grupo": "Fiscal", "nome": "Inscrição Estadual e/ou Municipal", "clausula": "Item 7.2, II TR", "assinalado": true, "matchAny": ["inscricao estadual", "inscricao municipal"]}, {"grupo": "Fiscal", "nome": "CND Federal (Receita/PGFN Unificada)", "clausula": "Item 7.2, III TR", "assinalado": true, "matchAny": ["cnd federal", "pgfn", "receita/pgfn"]}, {"grupo": "Fiscal", "nome": "CND Estadual (sede da licitante)", "clausula": "Item 7.2, IV TR", "assinalado": true, "matchAny": ["cnd estadual", "fazenda estadual"]}, {"grupo": "Fiscal", "nome": "CND Municipal (sede da licitante)", "clausula": "Item 7.2, IV TR", "assinalado": true, "matchAny": ["cnd municipal", "certidao municipal"]}, {"grupo": "Fiscal", "nome": "Certidão FGTS (CRF - Caixa)", "clausula": "Item 7.2, V TR", "assinalado": true, "matchAny": ["fgts", "crf"]}, {"grupo": "Trabalhista", "nome": "Certidão Negativa Débitos Trabalhistas (CNDT)", "clausula": "Item 7.2, VI TR", "assinalado": true, "matchAny": ["cndt", "trabalhista"]}, {"grupo": "Econômica", "nome": "Certidão Negativa de Falência / Recuperação Judicial", "clausula": "Item 7.3, I TR", "assinalado": true, "matchAny": ["falencia", "recuperacao judicial"]}, {"grupo": "Econômica", "nome": "Balanço Patrimonial + DRE (2 últimos exercícios - inclusive ME/EPP!)", "clausula": "Item 7.3, II e II.3 TR", "assinalado": true, "matchAny": ["balanco patrimonial", "ecd", "sped"]}, {"grupo": "Econômica", "nome": "Índices Contábeis assinados por Contador (LG, SG, LC > 1,00 ou PL 5%)", "clausula": "Item 7.3, II.5 TR / Anexo V", "assinalado": true, "matchAny": ["indices contabeis", "liquidez", "ilc"]}, {"grupo": "Técnica", "nome": "Atestado(s) de Capacidade Técnica (mín. 01 equivalente)", "clausula": "Item 6.7.2 / 7.4.1 TR", "assinalado": true, "matchAny": ["atestado"]}, {"grupo": "Técnica", "nome": "Amostras Físicas + Laudos Laboratoriais ABNT/ASTM (5 dias úteis pós-convocação)", "clausula": "Item 12 Edital / 3.7 TR", "assinalado": true, "matchAny": ["laudo", "amostra", "abnt"]}, {"grupo": "Cadastros", "nome": "Declarações Unificadas (Anexo III)", "clausula": "Item 11.14.1 Edital", "assinalado": true, "matchAny": ["declaracoes unificadas", "anexo iii"]}, {"grupo": "Cadastros", "nome": "Declaração ME/EPP (Anexo IV) + Certidão Simplificada Junta Comercial", "clausula": "Item 11.14.2, a e b Edital", "assinalado": true, "matchAny": ["junta comercial", "simplificada", "anexo iv"]}, {"grupo": "Cadastros", "nome": "Formato PDF Pesquisável + Assinatura Digital ICP-Brasil (sem assinatura escaneada)", "clausula": "Item 6.12 / 11.12, I (TCM/BA 1.383/19)", "assinalado": true, "matchAny": ["pdf pesquisavel", "icp-brasil", "certificado digital"]}]};
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
  const brl = v => Number(v || 0).toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
  const ler = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch { return {}; } };
  const toast = msg => { const w = $('#toast-wrap'); if (!w) return; const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; w.appendChild(d); setTimeout(() => d.remove(), 3500); };
  const irParaAba = k => { try { parent.document.querySelector(`nav.abas button[data-aba="${k}"]`)?.click(); } catch {} };

  // ═══ processo por edital (20/12): cada edital tem o seu espaço de trabalho; s.readequada = o processo ATIVO,
  //     s.processos[editalId] guarda os outros. Campos nascem do cadastro do edital (aba Editais/Search) e da empresa.
  const M = () => window.IMP_MODELOS;
  // 21/12/2026: coisas de validação do Thiago (pós-disputa, auditoria de layout) só aparecem no PC dele (127.0.0.1/localhost),
  // nunca no site que o sócio usa. Liga em outro lugar com localStorage imperiumArquiteto = '1'.
  const REFINO = (() => { try { const h = (window.top || window).location.hostname; return /^(127\.0\.0\.1|localhost|\[::1\])$/.test(h) || localStorage.getItem('imperiumArquiteto') === '1'; } catch (e) { return /^(127\.0\.0\.1|localhost)$/.test(location.hostname); } })();
  const up = v => String(v || '').toUpperCase();
  // 21/12/2026: selo do gatilho de inexequibilidade conferido na hora (antes era a norma crua em CAIXA ALTA no topo da Exequibilidade)
  function seloGatilho(s, r, gat) {
    const e = (s.editais || []).find(x => x.id === r.editalId) || {};
    const E071 = r.editalId === 'ed_remanso_071' && window.IMP_MODELOS && window.IMP_MODELOS.EDITAL_071;   // PE 071: gatilho lido do edital (item 10.3.1)
    const ed = +e.gatilhoPct || +e.gatilhoInexequibilidadePct || (E071 ? +E071.gatilhoPct : 0), pag = e.fontes && e.fontes.gatilhoPct && e.fontes.gatilhoPct.p;
    const norma = String(r.normaInexeq || e.decretoInexequibilidade || '').trim();
    let cls, txt;
    if (ed && ed === gat) { cls = 'ok'; txt = `✓ Gatilho ${gat}% confere com o edital${pag ? ` (p. ${pag})` : ''}`; }
    else if (ed) { cls = 'at'; txt = `! Gatilho ${gat}% difere do edital (${ed}%): confira`; }
    else if (gat === 50) { cls = 'ok'; txt = '✓ Gatilho 50% = padrão federal (IN SEGES/ME nº 73/2022, art. 34)'; }
    else { cls = 'at'; txt = `◌ Gatilho ${gat}% sem fonte no edital: confira`; }
    const base = norma || (gat === 50 ? 'IN SEGES/ME nº 73/2022, art. 34 · Lei nº 14.133/2021, art. 59' : 'Lei nº 14.133/2021, art. 59');
    if (!document.getElementById('exq-selo-css')) { const st = document.createElement('style'); st.id = 'exq-selo-css';
      st.textContent = '.exq-selo{display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;font:500 12px Montserrat,system-ui,sans-serif;letter-spacing:0}'
        + '.exq-selo b{font-weight:600;padding:3px 10px;border-radius:999px;border:1px solid}.exq-selo .ok{color:#8fd19e;border-color:rgba(143,209,158,.45);background:rgba(143,209,158,.08)}'
        + '.exq-selo .at{color:#e8b15c;border-color:rgba(232,177,92,.45);background:rgba(232,177,92,.08)}.exq-selo span{opacity:.7}'
        + 'html.tema-claro .exq-selo .ok{color:#26733c}html.tema-claro .exq-selo .at{color:#965e10}';
      document.head.appendChild(st); }
    return `<div class="exq-selo" title="Gatilho de inexequibilidade: abaixo dele o órgão presume inexequível e abre diligência (presunção relativa, TCU Acórdão 465/2024-Plenário)."><b class="${cls}">${esc(txt)}</b><span>Base: ${esc(base)}</span></div>`;
  }
  function numeroDoEdital(ed) {
    if (ed.numero) return ed.numero;
    const m = String(ed.objeto || '').match(/(?:PE|PREG[ÃA]O[^0-9]{0,20}|N[ºo°]\s*)\s*(\d{1,4}\s*\/\s*\d{4})/i) || String(ed.pncpId || '').match(/-(\d{4})-(\d+)$/);
    return m ? (m[2] && !m[1].includes('/') ? `${m[2]}/${m[1]}` : m[1].replace(/\s/g, '')) : '';
  }
  function novoProcesso(ed, s) {
    const prop = (s.propostas || []).find(p => p.editalId === ed.id);
    const muni = ed.municipio ? `${ed.municipio}${ed.uf ? '/' + ed.uf : ''}` : (String(ed.orgao || '').match(/de ([^/(·]+?)\s*\/\s*([A-Z]{2})/) || []).slice(1).join('/');
    const itens = Array.isArray(ed.itens) && ed.itens.length ? JSON.parse(JSON.stringify(ed.itens))
      : prop ? prop.itens.map((x, i) => ({ lote: '01', item: String(i + 1).padStart(2, '0'), nome: x.nome, unidade: 'UNID', qtd: +x.qtd || 0, valorEstimadoUnit: 0,
          valorPropUnit: Math.round((+x.custoUnit || 0) * (1 + (+prop.margemPlanejada || 16) / 100) * 100) / 100, custoUnit: +x.custoUnit || 0, marca: '', modelo: '', spec: '' }))
      : [];
    return { editalId: ed.id, loteFiltro: 'TODOS', empresaId: (prop && prop.empresaId) || '1',
      pregao: numeroDoEdital(ed), processo: ed.processo || '', destinatario: up(ed.orgao), comissao: 'AGENTE DE CONTRATAÇÃO / COMISSÃO DE CONTRATAÇÃO',
      objeto: up(ed.objeto), objetoCurto: ed.objeto || '', municipio: muni, prazoEntregaDias: +ed.prazoEntregaDias || 30, validadeDias: +ed.validadeDias || 60,
      gatilhoPct: +ed.gatilhoInexequibilidadePct || 75, normaInexeq: ed.decretoInexequibilidade || 'Lei nº 14.133/2021, art. 59', aliqTributos: 6.5,
      insumos: '', conformidade: '', valorArrematadoLote: 0, itens };
  }
  function carregarEstado() {
    const s = ler();
    if (!s.config) s.config = { margemMinima: 12, corteAderencia: 70, despesasAdm: 5, custoCapitalMes: 1.5, aliq1: 6.0, aliq2: 11.33, aliq3: 14.5, metaMensal: 800000 };
    if (!s.empresas || !s.empresas.length) s.empresas = [{ id:'1', nome:PE071.empresaModelo.razaoSocial, cnpj:PE071.empresaModelo.cnpj, regime:'Simples Nacional', enq:'EPP' }];
    if (!s.processos) s.processos = {};
    if (!s.garimpo) s.garimpo = { loteFiltro:'02', achados:[] };
    const Mo = M();
    // exemplo PE 071 (já ganho): migra o formato antigo e completa os campos do documento
    if (!s.readequada) s.readequada = { loteFiltro:'02', empresaId:'1', pregao:PE071.edital.numero, processo:PE071.edital.processo, validadeDias:60, prazoEntregaDias:25, valorArrematadoLote:132999.88, itens:JSON.parse(JSON.stringify(PE071.itens.filter(x => x.lote === '02'))) };   // só o Lote 02 foi disputado e vencido
    const r = s.readequada;
    if (!r.editalId) {
      const E = Mo ? Mo.EDITAL_071 : {};
      Object.assign(r, { editalId: 'ed_remanso_071', destinatario: E.destinatario, comissao: E.comissao, objeto: E.objeto, objetoCurto: E.objetoCurto, orgaoLongo: E.orgaoLongo,
        municipio: E.municipio, insumos: E.insumos, conformidade: E.conformidade, gatilhoPct: 75, normaInexeq: E.normaInexeq, aliqTributos: 6.5 });
      if (Mo) {
        const chute = { '01': 64, '02': 39.5, '03': 8.6 };   // estimativa antiga do AI Studio -> composição real da GM
        Mo.semearPE071(r.itens);
        r.itens.forEach(it => { if (['01','02'].includes(it.lote) && +it.custoUnit === chute[it.item]) it.custoUnit = Math.round(it.composicao.reduce((a, x) => a + x.v, 0) * 100) / 100; });
      }
    }
    // perfil da empresa para os documentos: a GM nasce com os dados da proposta aprovada
    if (Mo) s.empresas.forEach(e => { if (!e.perfil) e.perfil = String(e.cnpj) === Mo.PERFIL_GM.cnpj ? { ...Mo.PERFIL_GM } : { ...Mo.PERFIL_VAZIO, razao: e.nome || '', cnpj: e.cnpj || '' }; });
    return s;
  }
  function salvarEstado(fn) { const s = carregarEstado(); fn(s); localStorage.setItem(KEY, JSON.stringify(s)); renderAtual(); }
  function trocarEdital(st, id) {
    const cur = st.readequada;
    if (cur && cur.editalId === id) return;
    if (cur && cur.editalId) st.processos[cur.editalId] = cur;
    const ed = (st.editais || []).find(e => e.id === id);
    st.readequada = st.processos[id] || (ed ? novoProcesso(ed, st) : cur);
    delete st.processos[id];
  }
  const lotesDe = r => [...new Set((r.itens || []).map(x => x.lote))].sort();
  const subabasLote = (r, sel, attr) => `<div class="subabas">${[...lotesDe(r), 'TODOS'].map(l => `<button type="button" data-${attr}="${esc(l)}" class="${sel===l?'on':''}">${l==='TODOS'?'Todos os Lotes':'Lote '+esc(l)}</button>`).join('')}</div>`;
  const seletorEdital = s => {
    const r = s.readequada, eds = (s.editais || []).slice();
    if (!eds.some(e => e.id === r.editalId)) eds.unshift({ id: r.editalId, orgao: r.destinatario || 'Edital', objeto: r.objetoCurto || r.objeto || '' });
    return `<label>Edital em trabalho<select id="selProc">${eds.map(e => `<option value="${esc(e.id)}" ${e.id===r.editalId?'selected':''}>${esc(e.orgao)} — ${esc(String(e.objeto||'').slice(0,60))}</option>`).join('')}</select></label>`;
  };
  const empresaDe = (s, r) => s.empresas.find(e => String(e.id) === String(r.empresaId)) || s.empresas[0];
  const ctxDoc = (s, r, itensVis) => ({ numero: r.pregao, processo: r.processo, itens: itensVis, loteSel: r.loteFiltro, prazoEntregaDias: r.prazoEntregaDias || 30,
    validadeDias: r.validadeDias || 60, aliqTributos: r.aliqTributos || 6.5, perfil: empresaDe(s, r).perfil,
    edital: { destinatario: r.destinatario, comissao: r.comissao, objeto: r.objeto, objetoCurto: r.objetoCurto, orgaoLongo: r.orgaoLongo, municipio: r.municipio, insumos: r.insumos, conformidade: r.conformidade } });
  const faltando = (s, r) => {
    const p = empresaDe(s, r).perfil || {}, f = [];
    [['pregao','nº do pregão'],['processo','nº do processo'],['destinatario','destinatário'],['objeto','objeto']].forEach(([k, n]) => { if (!r[k]) f.push(n); });
    [['razao','razão social'],['cnpj','CNPJ'],['rep','representante'],['repCpf','CPF do representante'],['banco','banco']].forEach(([k, n]) => { if (!p[k]) f.push(n); });
    if (!(r.itens || []).length) f.push('itens');
    return f;
  };
  const campo = (k, rot, v, tipo = 'text', extra = '') => `<label>${rot}<input data-pc="${k}" type="${tipo}" value="${esc(v ?? '')}" ${extra}></label>`;

  function docValidacaoHTML(s) {
    const ed = PE071.edital, emp = PE071.empresaModelo, checks = PE071.validacaoLayout;
    const resumoLotes = PE071.lotes.map(l => {
      const its = (s.readequada.itens || []).filter(x => x.lote === l.lote);
      const tot = its.reduce((a, x) => a + (+x.qtd || 0) * (+(x.valorPropUnit ?? x.valorEstimadoUnit ?? 0)), 0);
      const pct = l.estimado > 0 ? (tot / l.estimado * 100) : 100;
      return `<tr><td>Lote ${l.lote} (${esc(l.tipo)})</td><td>${brl(l.estimado)}</td><td>${brl(l.estimado * 0.75)}</td><td>${brl(tot)}</td><td><b>${pct.toFixed(2).replace('.', ',')}%</b> ${pct < 75 ? '(Diligência <75%)' : ''}</td></tr>`;
    }).join('');
    return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Validação de Layout · GM Remanso × Edital 071/2026</title>
    <style>body{font-family:Arial,sans-serif;padding:28px;color:#111;line-height:1.45;max-width:1000px;margin:0 auto}h1,h2{color:#0f4c81}table{width:100%;border-collapse:collapse;margin:10px 0 18px}th,td{border:1px solid #cbd5e1;padding:8px;font-size:12.5px;text-align:left}th{background:#f1f5f9}.ok{color:#0f766e;font-weight:700}.err{color:#be123c;font-weight:700}.al{color:#b45309;font-weight:700}</style></head><body>
    <h1>DOCUMENTO DE VALIDAÇÃO DE LAYOUT · PROPOSTA × EDITAL PE SRP 071/2026</h1>
    <p><b>Órgão:</b> ${esc(ed.orgao)} (CNPJ ${esc(ed.cnpjOrgao)}) · <b>Processo:</b> ${esc(ed.processo)}<br>
       <b>Empresa Modelo:</b> ${esc(emp.razaoSocial)} (CNPJ ${esc(emp.cnpj)})<br>
       <b>Representante:</b> ${esc(emp.representante)} · RG ${esc(emp.rg)} · CPF ${esc(emp.cpf)} · ${esc(emp.cargo)}</p>
    <h2>1. Compatibilidade do Layout (PROPOSTA COMERCIAL GM REMANSOdocx.pdf)</h2>
    <table><thead><tr><th>Item Analisado</th><th>Status</th><th>Diagnóstico & Correção Aplicada na Readequada</th></tr></thead><tbody>
    ${checks.map(c => `<tr><td><b>${esc(c.campo)}</b></td><td class="${c.status==='COMPATIVEL'?'ok':c.status==='INCOMPATIVEL'?'err':'al'}">${esc(c.status)}</td><td>${esc(c.obs)}</td></tr>`).join('')}
    </tbody></table>
    <h2>2. Resumo dos 4 Lotes × Regra de 75% (Decreto Municipal 2970/2023)</h2>
    <table><thead><tr><th>Lote</th><th>Estimado Edital</th><th>Gatilho 75%</th><th>Valor Atual</th><th>% do Estimado</th></tr></thead><tbody>${resumoLotes}</tbody></table>
    <h2>3. Documentação Assinalada pelo Edital (Item 7 TR + Item 11 Edital)</h2>
    <table><thead><tr><th>Grupo</th><th>Documento Exigido</th><th>Cláusula</th></tr></thead><tbody>
    ${PE071.docExigencias.map(d => `<tr><td>${esc(d.grupo)}</td><td>${esc(d.nome)}</td><td>${esc(d.clausula)}</td></tr>`).join('')}
    </tbody></table>
    <p style="margin-top:20px"><b>Validação pela Empresa:</b> [  ] Aprovado layout corrigido &nbsp;&nbsp;&nbsp; Data: ____/____/2026 &nbsp;&nbsp;&nbsp; Assinatura: ___________________________</p>
    </body></html>`;
  }

  // 21/12/2026: o aviso de inexequibilidade virou um cartão (posição do lote × limite, norma do edital e base legal separadas)
  const pctBR = v => (+v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
  function cartaoExequibilidade(r, razao, gat, prop, est) {
    const partes = String(r.normaInexeq || '').split(/\s*·\s*/).filter(Boolean);
    const normaEdital = partes.find(x => !/14\.133/.test(x)) || '';
    const limite = est * gat / 100, abaixo = razao < gat, larg = Math.max(0, Math.min(100, razao));
    if (!abaixo) return `<div class="rq-exq ok"><div class="rq-exq-cab"><span class="rq-selo">✓ Dentro do limite de exequibilidade</span><span class="rq-ref">${esc(normaEdital || 'Lei nº 14.133/2021, art. 59')}</span></div>
      <p>Lote em <b>${pctBR(razao)}</b> do valor estimado, acima do limite de ${gat}% (${brl(limite)}). Não há presunção de inexequibilidade.</p>
      <div class="rq-barra" role="img" aria-label="${pctBR(razao)} do estimado; limite ${gat}%"><i style="width:${larg}%"></i><em style="left:${gat}%"><span>${gat}%</span></em></div></div>`;
    return `<div class="rq-exq"><div class="rq-exq-cab"><span class="rq-selo">Presunção de inexequibilidade</span><span class="rq-ref">${esc(normaEdital || 'Lei nº 14.133/2021, art. 59, III')}</span></div>
      <p>O lote está em <b>${pctBR(razao)}</b> do valor estimado (${brl(prop)} de ${brl(est)}), abaixo do limite de <b>${gat}%</b> (${brl(limite)})${normaEdital ? ` previsto no ${esc(normaEdital)}` : ''}.</p>
      <div class="rq-barra" role="img" aria-label="${pctBR(razao)} do estimado; limite ${gat}%"><i style="width:${larg}%"></i><em style="left:${gat}%"><span>${gat}%</span></em></div>
      <div class="rq-exq-pe"><small>A presunção é relativa: a licitante demonstra a viabilidade dos preços com a planilha de composição de custos na diligência (Lei nº 14.133/2021, art. 59, § 2º; TCU, Acórdão 465/2024-Plenário).</small>
      <button type="button" class="leve" id="btnExqCard">Abrir planilha <span aria-hidden="true">→</span></button></div></div>`;
  }
  if (!document.getElementById('rq-estilo')) {
    const st = document.createElement('style'); st.id = 'rq-estilo';
    st.textContent = `
      .rq-acoes{display:flex;flex-direction:column;align-items:stretch;gap:8px;min-width:270px;margin-left:auto;align-self:flex-end}
      .pagina button.rq-primario{display:flex;align-items:center;gap:12px;padding:10px 16px;text-align:left}
      .rq-primario .rq-ico{flex:none;opacity:.9}.rq-primario b{display:block;font-size:14px;letter-spacing:.2px}
      .rq-primario small{display:block;font-size:11.5px;opacity:.78;font-weight:400;margin-top:2px}
      .rq-sec{display:flex;gap:8px}.rq-sec button{flex:1;font-size:12.5px;white-space:nowrap}
      .rq-exq{border:1px solid color-mix(in srgb,var(--am) 38%,transparent);background:color-mix(in srgb,var(--am) 6%,transparent);border-left:4px solid var(--am);border-radius:10px;padding:12px 16px;margin:4px 0 12px}
      .rq-exq.ok{border-color:color-mix(in srgb,var(--teal) 34%,transparent);background:color-mix(in srgb,var(--teal) 5%,transparent);border-left-color:var(--teal)}
      .rq-exq-cab{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:6px}
      .rq-selo{font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--am)}.rq-exq.ok .rq-selo{color:var(--teal)}
      .rq-ref{font-size:11.5px;color:var(--dim);border:1px solid var(--borda);border-radius:999px;padding:2px 10px}
      .rq-exq p{margin:0 0 10px;font-size:13.5px;line-height:1.5;color:var(--fg)}
      .rq-barra{position:relative;height:8px;border-radius:99px;background:color-mix(in srgb,var(--fg) 9%,transparent);margin:6px 0 18px}
      .rq-barra i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--am)}.rq-exq.ok .rq-barra i{background:var(--teal)}
      .rq-barra em{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--fg);opacity:.7;font-style:normal}
      .rq-barra em span{position:absolute;top:16px;left:50%;transform:translateX(-50%);font-size:10.5px;color:var(--dim);white-space:nowrap}
      .rq-exq-pe{display:flex;justify-content:space-between;align-items:center;gap:14px}.rq-exq-pe small{color:var(--dim);font-size:11.5px;line-height:1.45}
      .rq-exq-pe button{white-space:nowrap}
      @media (max-width:720px){.rq-acoes{min-width:0;width:100%}.rq-sec{flex-direction:column}.rq-exq-pe{flex-direction:column;align-items:flex-start}}`;
    document.head.appendChild(st);
  }

  function renderReadequada() {
    const view = $('#view-readequada'); if (!view) return;
    const s = carregarEstado(), r = s.readequada, Mo = M(), loteSel = lotesDe(r).includes(r.loteFiltro) ? r.loteFiltro : 'TODOS';
    const itensVis = loteSel === 'TODOS' ? r.itens : r.itens.filter(x => x.lote === loteSel);
    const aliq = +r.aliqTributos || 6.5, gat = +r.gatilhoPct || 75, cs = itensVis.map(it => Mo.contas(it, aliq));
    const estVis = itensVis.reduce((a, x) => a + (+x.qtd || 0) * (+x.valorEstimadoUnit || 0), 0);
    const propVis = cs.reduce((a, c) => a + c.receita, 0), lucroVis = cs.reduce((a, c) => a + c.lucroTotal, 0);
    const razao = estVis > 0 ? (propVis / estVis) * 100 : 100, margemLiq = propVis > 0 ? (lucroVis / propVis * 100).toFixed(1) : '0.0';
    const acimaEst = itensVis.some(it => +it.valorEstimadoUnit && (+it.valorPropUnit || 0) > (+it.valorEstimadoUnit || 0) + 0.001);
    const emp = empresaDe(s, r), pf = emp.perfil || {}, falta = faltando(s, r), ehExemplo = r.editalId === 'ed_remanso_071';

    view.innerHTML = `
      <div class="topo">
        <div><h1>PROPOSTA READEQUADA</h1>
        <p class="sub">Escolha o edital: os campos vêm do cadastro do edital e da empresa. Ajuste itens e valores e gere a proposta pronta para assinar.</p></div>
        <div class="rq-acoes">
          <button type="button" class="ok rq-primario" id="btnPropFinal"><svg class="rq-ico" aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg><span><b>Gerar proposta comercial</b><small>PDF no layout GM, pronto para assinar</small></span></button>
          <div class="rq-sec">
            <button type="button" class="leve" id="btnIrExeq">Planilha de exequibilidade <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </div>
      ${falta.length ? `<div class="alerta al-a">! Falta preencher: <b>${esc(falta.join(', '))}</b>. O documento sai com esses campos em branco.</div>` : ''}
      ${acimaEst ? '<div class="alerta al-r">✕ Há item acima do valor estimado do edital (risco de desclassificação).</div>' : ''}
      ${estVis ? cartaoExequibilidade(r, razao, gat, propVis, estVis) : ''}
      <div class="kpis">
        <div class="kpi"><small>Estimado do Lote</small><b>${estVis ? brl(estVis) : '—'}</b></div>
        <div class="kpi"><small>Total Readequada</small><b style="color:var(--cy)">${brl(propVis)}</b></div>
        <div class="kpi"><small>% do Estimado (gatilho ${gat}%)</small><b style="color:${razao>=gat?'var(--teal)':'var(--am)'}">${estVis ? razao.toFixed(2).replace('.', ',') + '%' : '—'}</b></div>
        <div class="kpi"><small>Margem Líquida</small><b style="color:${+margemLiq>=(+s.config.margemMinima||12)?'var(--teal)':'var(--rose)'}">${String(margemLiq).replace('.', ',')}%</b></div>
      </div>
      <div class="caixa filtros">
        ${seletorEdital(s)}
        <label>Empresa Proponente<select id="rqEmp">${s.empresas.map(e => `<option value="${e.id}" ${String(e.id)===String(r.empresaId)?'selected':''}>${esc(e.nome)} (${esc(e.cnpj)})</option>`).join('')}</select></label>
        ${campo('prazoEntregaDias', 'Prazo de entrega (dias)', r.prazoEntregaDias || 30, 'number', 'min="1"')}
        ${campo('validadeDias', 'Validade (dias)', r.validadeDias || 60, 'number', 'min="1"')}
        <label>Valor Final Arrematado (R$)<input id="rqAlvo" type="number" step="0.01" value="${propVis.toFixed(2)}"></label>
        <button type="button" class="ok" id="btnRatear">⚡ Ratear Proporcional (2 casas)</button>
      </div>
      <details class="caixa" ${falta.some(f => ['nº do pregão','nº do processo','destinatário','objeto'].includes(f)) ? 'open' : ''}><summary><b>DADOS DO EDITAL</b> <span class="mini">· vêm do cadastro do edital, edite se precisar</span></summary>
        <div class="filtros" style="margin-top:10px">
          ${campo('pregao', 'Pregão nº', r.pregao)}${campo('processo', 'Processo adm. nº', r.processo)}
          ${campo('destinatario', 'Destinatário (À ...)', r.destinatario)}${campo('comissao', 'Comissão / agente', r.comissao)}
          ${campo('municipio', 'Município/UF de entrega', r.municipio)}${campo('gatilhoPct', 'Gatilho inexequibilidade (%)', gat, 'number', 'min="0" max="100"')}
          ${campo('normaInexeq', 'Norma da inexequibilidade', r.normaInexeq)}${campo('orgaoLongo', 'Órgão (exequibilidade)', r.orgaoLongo)}
          <label style="grid-column:1/-1">Objeto (como no edital)<textarea data-pc="objeto" rows="3">${esc(r.objeto)}</textarea></label>
          <label style="grid-column:1/-1">Objeto resumido (exequibilidade)<input data-pc="objetoCurto" value="${esc(r.objetoCurto)}"></label>
        </div></details>
      <details class="caixa" ${falta.some(f => ['razão social','CNPJ','representante','CPF do representante','banco'].includes(f)) ? 'open' : ''}><summary><b>PROPONENTE · ${esc(emp.nome)}</b> <span class="mini">· dados da empresa, servem para todos os editais</span></summary>
        <div class="filtros" style="margin-top:10px">
          ${Mo.CAMPOS_PERFIL.map(([k, rot]) => `<label>${esc(rot)}<input data-pf="${k}" value="${esc(pf[k] ?? '')}"></label>`).join('')}
          <label>Logo (cabeçalho)<input id="pfLogo" type="file" accept="image/*"></label>
          ${pf.logo ? `<span class="mini" style="align-self:end">logo carregado ✓ <button type="button" class="x" id="pfLogoX">✕</button></span>` : ''}
        </div></details>
      ${subabasLote(r, loteSel, 'lote')}
      <div class="rq-itens">   <!-- 22/12: tabela na largura toda (antes 2/3 ao lado do Refino, que no site virava coluna vazia) -->
        <div class="caixa"><h2>ITENS (${itensVis.length})</h2>
          <div class="rq-rolar"><table class="rq-tab"><thead><tr><th>Lote/It</th><th>Descrição</th><th>Marca / Modelo</th><th>Qtd</th><th>Est. Un.</th><th>Unit. Readequado</th><th>Total</th><th></th></tr></thead>
          <tbody>${itensVis.map(it => {
            const idx = r.itens.indexOf(it), vu = +(it.valorPropUnit ?? it.valorEstimadoUnit ?? 0);
            const pct = +it.valorEstimadoUnit ? (vu / it.valorEstimadoUnit * 100).toFixed(1).replace('.', ',') + '% do est.' : 'sem estimado';
            return `<tr><td class="num">${esc(it.lote)}.${esc(it.item)}</td><td><b>${esc(it.nome)}</b><br><span class="mini">${esc(it.unidade)} · Custo ${brl(it.custoUnit)} · ${pct}</span>
                <button type="button" class="rq-spec-bt" aria-expanded="false" onclick="window.rqSpec(this)">✎ especificação do TR ${(it.spec||'').length > 40 ? '✓' : '(falta)'}</button></td>
              <td><div class="rq-mm"><input data-marca="${idx}" value="${esc(it.marca||'')}" placeholder="Marca" style="width:105px;padding:5px"><input data-modelo="${idx}" value="${esc(it.modelo||'')}" placeholder="Modelo" style="width:105px;padding:5px"></div></td>
              <td class="num">${it.qtd}</td><td class="num">${+it.valorEstimadoUnit ? brl(it.valorEstimadoUnit) : '—'}</td>
              <td><input data-vu="${idx}" type="number" step="0.01" value="${vu.toFixed(2)}" style="width:105px;padding:5px"></td>
              <td class="num"><b>${brl(vu * (+it.qtd || 0))}</b></td><td><button type="button" class="x" data-rmit="${idx}" title="Remover item">✕</button></td></tr>
              <tr class="rq-spec" hidden><td colspan="8"><textarea data-spec="${idx}" rows="9" placeholder="Cole aqui a especificação do Termo de Referência" style="width:100%">${esc(it.spec || '')}</textarea></td></tr>`;   // 22/12: especificação abre na largura toda
          }).join('') || '<tr><td colspan="8" class="vazio">Nenhum item. Cadastre abaixo os itens do lote que vai disputar.</td></tr>'}</tbody></table></div>
          <form id="f-add-it" class="filtros" style="margin-top:10px">
            <label>Lote<input name="lote" value="${esc(loteSel === 'TODOS' ? (lotesDe(r)[0] || '01') : loteSel)}" required style="width:60px"></label>
            <label>Item<input name="item" value="${String(itensVis.length + 1).padStart(2,'0')}" required style="width:60px"></label>
            <label style="flex:2">Descrição<input name="nome" required></label>
            <label>Unid.<input name="unidade" value="UNID" style="width:70px"></label>
            <label>Qtd<input name="qtd" type="number" min="1" required style="width:90px"></label>
            <label>Estimado un. (R$)<input name="est" type="number" step="0.01" min="0" value="0"></label>
            <label>Custo un. (R$)<input name="custo" type="number" step="0.01" min="0" value="0"></label>
            <button class="leve">+ Item</button>
          </form>
        </div>
        ${ehExemplo && REFINO ? `<details class="caixa refino-arq"><summary><b>🔧 REFINO DO ARQUITETO</b> <span class="mini">· pós-disputa: validação do layout GM × edital (só no seu PC, o sócio não vê)</span></summary>
          <div style="margin-top:10px"><button type="button" class="leve" id="btnDocValidacao">Relatório de validação do layout</button></div>
          <ul class="chk">${PE071.validacaoLayout.map(c => `<li><span class="i ${c.status==='COMPATIVEL'?'ok':c.status==='INCOMPATIVEL'?'no':'at'}">${c.status==='COMPATIVEL'?'✓':c.status==='INCOMPATIVEL'?'✕':'!'}</span><span><b>${esc(c.campo)}</b><br><span class="mini">${esc(c.obs)}</span></span></li>`).join('')}</ul>
        </details>` : ''}
      </div>`;

    ligarComuns(view);
    $('#rqEmp').onchange = e => salvarEstado(st => st.readequada.empresaId = e.target.value);
    view.querySelectorAll('[data-pf]').forEach(el => el.onchange = () => salvarEstado(st => { const e = empresaDe(st, st.readequada); e.perfil = { ...(e.perfil || {}), [el.dataset.pf]: el.value }; }));
    $('#pfLogo').onchange = e => { const f = e.target.files[0]; if (!f) return; const fr = new FileReader(); fr.onload = () => salvarEstado(st => { const em = empresaDe(st, st.readequada); em.perfil = { ...(em.perfil || {}), logo: fr.result }; }); fr.readAsDataURL(f); };
    if ($('#pfLogoX')) $('#pfLogoX').onclick = () => salvarEstado(st => { empresaDe(st, st.readequada).perfil.logo = ''; });
    view.querySelectorAll('[data-marca]').forEach(el => el.onchange = () => salvarEstado(st => st.readequada.itens[+el.dataset.marca].marca = el.value));
    view.querySelectorAll('[data-modelo]').forEach(el => el.onchange = () => salvarEstado(st => st.readequada.itens[+el.dataset.modelo].modelo = el.value));
    view.querySelectorAll('[data-spec]').forEach(el => el.onchange = () => salvarEstado(st => st.readequada.itens[+el.dataset.spec].spec = el.value.trim()));
    view.querySelectorAll('[data-vu]').forEach(el => el.onchange = () => salvarEstado(st => st.readequada.itens[+el.dataset.vu].valorPropUnit = +el.value));
    view.querySelectorAll('[data-rmit]').forEach(b => b.onclick = () => { if (confirm('Remover este item do processo?')) salvarEstado(st => st.readequada.itens.splice(+b.dataset.rmit, 1)); });
    $('#f-add-it').onsubmit = e => {
      e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
      salvarEstado(st => st.readequada.itens.push({ lote: d.lote.trim(), item: d.item.trim(), nome: d.nome.trim(), unidade: d.unidade || 'UNID', qtd: +d.qtd || 0, qtdMin: 0,
        valorEstimadoUnit: +d.est || 0, valorPropUnit: +d.est || +d.custo || 0, custoUnit: +d.custo || 0, marca: '', modelo: '', spec: '' }));
      toast('Item incluído.');
    };
    $('#btnIrExeq').onclick = () => irParaAba('exequibilidade');
    if ($('#btnExqCard')) $('#btnExqCard').onclick = () => irParaAba('exequibilidade');
    $('#btnRatear').onclick = () => {
      const alvo = +$('#rqAlvo').value; if (!alvo || !estVis) return toast('Informe o valor e os estimados dos itens.');
      const fator = alvo / estVis;
      salvarEstado(st => st.readequada.itens.forEach(it => { if (loteSel==='TODOS' || it.lote===loteSel) it.valorPropUnit = Math.floor((+it.valorEstimadoUnit||0)*fator*100)/100; }));
      toast('Rateio aplicado em 2 casas decimais!');
    };
    if ($('#btnDocValidacao')) $('#btnDocValidacao').onclick = () => {
      const h = docValidacaoHTML(s);
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([h], { type:'text/html' })); a.download = 'validacao-layout-gm-remanso-pe071-2026.html'; a.click();
      const w = window.open('', '_blank'); if (w) { w.document.write(h); w.document.close(); }
    };
    $('#btnPropFinal').onclick = () => {   // layout GM REMANSO (imperium-modelos.js), dados do processo ativo
      if (!itensVis.length) return toast('Sem itens neste lote.');
      Mo.abrir(Mo.proposta(ctxDoc(s, r, itensVis)));
    };
  }

  // seletor de edital, campos do processo e lotes: iguais nas duas abas
  function ligarComuns(view) {
    $('#selProc').onchange = e => salvarEstado(st => trocarEdital(st, e.target.value));
    view.querySelectorAll('[data-lote]').forEach(b => b.onclick = () => salvarEstado(st => st.readequada.loteFiltro = b.dataset.lote));
    view.querySelectorAll('[data-pc]').forEach(el => el.onchange = () => salvarEstado(st => { st.readequada[el.dataset.pc] = el.type === 'number' ? +el.value : el.value.trim(); }));
  }

  // 21/12: topo da Exequibilidade em 3 cartões (edital · parâmetros da conta · justificativa técnica)
  const EXQ_CSS = `.exq-param{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:14px;margin:18px 0 16px}
.exq-param>.exq-card:first-child>label{font-size:0;gap:0}   /* o título do cartão já diz "Edital em trabalho" */
.exq-card{background:var(--bg2,rgba(9,9,9,.6));border:1px solid var(--borda,rgba(201,201,201,.22));border-radius:14px;padding:14px 16px 16px;display:flex;flex-direction:column;gap:10px;min-width:0}
.exq-card.exq-larga{grid-column:1/-1}
.exq-card header{display:flex;align-items:center;gap:9px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--cy,#c9c9c9)}
.exq-card header b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;border:1px solid currentColor;font-size:10.5px;letter-spacing:0}
.exq-card header span{margin-left:auto;font-weight:500;letter-spacing:.04em;text-transform:none;opacity:.6;font-size:11.5px}
.exq-card label{display:flex;flex-direction:column;gap:6px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.92;min-width:0}
.exq-card select,.exq-card textarea,.exq-card input{width:100%;box-sizing:border-box;text-transform:none;letter-spacing:0;font-size:13.5px}
.exq-card textarea{resize:vertical;min-height:64px;line-height:1.45;font-family:inherit}
.exq-card small{text-transform:none;letter-spacing:0;font-size:11.5px;opacity:.68;line-height:1.35}
.exq-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.exq-un{position:relative;display:block}.exq-un input{padding-right:30px;text-align:right;font-variant-numeric:tabular-nums}
.exq-un i{position:absolute;right:11px;top:50%;transform:translateY(-50%);font-style:normal;opacity:.6;pointer-events:none}
.exq-meta{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12px;opacity:.8}.exq-meta b{font-weight:700;opacity:1}
@media (max-width:980px){.exq-param,.exq-2{grid-template-columns:1fr}}`;
  function renderExequibilidade() {
    const view = $('#view-exequibilidade'); if (!view) return;
    if (!document.getElementById('exq-css')) { const st = document.createElement('style'); st.id = 'exq-css'; st.textContent = EXQ_CSS; document.head.appendChild(st); }
    const s = carregarEstado(), r = s.readequada, cfg = s.config, Mo = M(), loteSel = lotesDe(r).includes(r.loteFiltro) ? r.loteFiltro : 'TODOS';
    const itensVis = loteSel === 'TODOS' ? r.itens : r.itens.filter(x => x.lote === loteSel);
    // conta do modelo GM (decisão do Thiago 20/12): custo s/ tributos (composição) + Simples sobre o preço; sem despesa adm. em dobro
    const aliq = +r.aliqTributos || 6.5, mMin = +cfg.margemMinima || 12, cargaPct = aliq / 100, gat = +r.gatilhoPct || 75;
    const cts = new Map(itensVis.map(it => [it, Mo.contas(it, aliq)]));
    const est = itensVis.reduce((a, x) => a + (+x.qtd || 0) * (+x.valorEstimadoUnit || 0), 0);
    const ofertado = itensVis.reduce((a, x) => a + cts.get(x).receita, 0);
    const custo = itensVis.reduce((a, x) => a + cts.get(x).custoSemTrib * cts.get(x).qtd, 0);
    const pisoZero = custo / (1 - cargaPct), pisoMargem = custo / (1 - cargaPct - mMin / 100);
    const razao = est > 0 ? (ofertado / est) * 100 : 100, lucro = itensVis.reduce((a, x) => a + cts.get(x).lucroTotal, 0);
    const cls = ofertado < pisoZero ? 'al-r' : (razao < gat || ofertado < pisoMargem) ? 'al-a' : 'al-v';
    const msg = !itensVis.length ? 'Sem itens: cadastre os itens na aba Prop. Readequada.'
      : ofertado < pisoZero ? '<b>✕ Inexequível.</b> A oferta fica abaixo do custo somado aos tributos.'
      : razao < gat ? `<b>! Diligência provável.</b> Oferta em ${razao.toFixed(2).replace('.', ',')}% do estimado, abaixo do gatilho de ${gat}% (${brl(est*gat/100)}). Lucro líquido estimado: ${brl(lucro)}.`
      : `<b>✓ Exequível.</b> Acima do gatilho de ${gat}%, com lucro líquido estimado de ${brl(lucro)}.`;
    const baseMsg = itensVis.length && ofertado >= pisoZero ? `<span class="alerta-base">Base: ${esc(r.normaInexeq || 'Lei nº 14.133/2021, art. 59')}</span>` : '';   // 22/12: norma em letra normal, fora da frase (padrão do selo)

    view.innerHTML = `
      <div class="topo"><div>${seloGatilho(s, r, gat)}<h1>EXEQUIBILIDADE</h1>
        <p class="sub">Composição de custos por item do edital em trabalho, trava do gatilho de inexequibilidade e a justificativa no layout aprovado.</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="leve" id="btnIrGar">⛏ Ir p/ Garimpo</button>
          <button type="button" class="ok" id="btnDiligencia">🖨 Gerar Demonstração de Exequibilidade</button>
        </div></div>
      <div class="exq-param">
        <section class="exq-card"><header><b>1</b>Edital em trabalho</header>
          ${seletorEdital(s)}
          <div class="exq-meta"><span>Pregão <b>${esc(r.pregao || '—')}</b></span><span>Processo <b>${esc(r.processo || '—')}</b></span><span>${lotesDe(r).length} lote(s)</span><span>Estimado ${loteSel === 'TODOS' ? 'total' : 'do lote ' + esc(loteSel)} <b>${est ? brl(est) : '—'}</b></span></div>
        </section>
        <section class="exq-card"><header><b>2</b>Parâmetros da conta</header>
          <div class="exq-2">
            <label>Tributos sobre o preço<span class="exq-un"><input data-pc="aliqTributos" type="number" step="0.01" min="0" value="${aliq}"><i>%</i></span><small>Simples Nacional sobre o preço (conta GM)</small></label>
            <label>Gatilho de inexequibilidade<span class="exq-un"><input data-pc="gatilhoPct" type="number" min="0" max="100" value="${gat}"><i>%</i></span><small>${est ? '= ' + brl(est * gat / 100) + ' · ' : ''}${esc(r.normaInexeq || 'Lei 14.133/2021, art. 59')}</small></label>
          </div>
        </section>
        <section class="exq-card exq-larga"><header><b>3</b>Justificativa técnica<span>entra no texto da demonstração</span></header>
          <div class="exq-2">
            <label>Insumos comprados em escala<textarea data-pc="insumos" rows="3" placeholder="ex.: tecido, zíperes, aviamentos">${esc(r.insumos || '')}</textarea></label>
            <label>Conformidade técnica e laudos<textarea data-pc="conformidade" rows="3" placeholder="normas e laudos exigidos no TR">${esc(r.conformidade || '')}</textarea></label>
          </div>
        </section>
      </div>
      ${subabasLote(r, loteSel, 'lote')}
      <div class="alerta ${cls}"><div>${msg}${baseMsg}</div></div>
      <div class="kpis">
        <div class="kpi"><small>Custo s/ tributos</small><b>${brl(custo)}</b></div>
        <div class="kpi"><small>Ponto de Equilíbrio (0%)</small><b style="color:var(--am)">${brl(pisoZero)}</b></div>
        <div class="kpi"><small>Gatilho ${gat}% do estimado</small><b>${est ? brl(est * gat / 100) : '—'}</b></div>
        <div class="kpi"><small>Oferta (${est ? razao.toFixed(1).replace('.', ',') + '%' : 'sem estimado'})</small><b style="color:var(--cy)">${brl(ofertado)}</b></div>
        <div class="kpi"><small>Lucro Líquido</small><b style="color:${lucro>=0?'var(--teal)':'var(--rose)'}">${brl(lucro)}</b></div>
      </div>
      <div class="caixa"><h2>ANÁLISE ITEM A ITEM · ABRA A COMPOSIÇÃO PARA DETALHAR O CUSTO</h2>
        <table><thead><tr><th>Lote/It</th><th>Produto</th><th>Qtd</th><th>Custo Un. (R$)</th><th>Piso 0%</th><th>Ofertado Un.</th><th>Lucro Un.</th><th>% do Est.</th><th>Status</th></tr></thead>
        <tbody>${itensVis.map(it => {
          const idx = r.itens.indexOf(it), c = cts.get(it), pz = c.custoSemTrib / (1 - cargaPct);
          const pEst = +it.valorEstimadoUnit ? (c.preco / it.valorEstimadoUnit * 100) : null, ok = c.preco >= pz;
          return `<tr><td class="num">${esc(it.lote)}.${esc(it.item)}</td><td><b>${esc(it.nome)}</b>
              <details><summary class="mini">composição de custos (${c.comp.length} linhas)</summary>
                <table style="margin-top:6px"><tbody>${c.comp.map((x, j) => `<tr><td><input data-cg="${idx}:${j}:g" value="${esc(x.g)}" style="width:150px;padding:4px"></td>
                  <td><input data-cg="${idx}:${j}:d" value="${esc(x.d)}" style="width:100%;min-width:220px;padding:4px"></td>
                  <td><input data-cg="${idx}:${j}:v" type="number" step="0.01" value="${(+x.v||0).toFixed(2)}" style="width:85px;padding:4px"></td>
                  <td><button type="button" class="x" data-cx="${idx}:${j}">✕</button></td></tr>`).join('')}</tbody></table>
                <button type="button" class="leve sm" data-cadd="${idx}">+ linha</button></details></td>
            <td class="num">${it.qtd}</td>
            <td><input data-cu="${idx}" type="number" step="0.01" value="${c.custoSemTrib.toFixed(2)}" style="width:95px;padding:5px"></td>
            <td class="num">${brl(pz)}</td><td class="num"><b>${brl(c.preco)}</b></td>
            <td class="num" style="color:${c.lucro>=0?'var(--teal)':'var(--rose)'}">${brl(c.lucro)}</td>
            <td class="num" style="color:${pEst!=null&&pEst<gat?'var(--am)':'var(--teal)'}">${pEst==null?'—':pEst.toFixed(1).replace('.', ',')+'%'}</td>
            <td><span class="tag ${!ok?'t-rs':pEst!=null&&pEst<gat?'t-am':'t-ok'}">${!ok?'Inexequível':pEst!=null&&pEst<gat?'Diligência':'Exequível'}</span></td></tr>`;
        }).join('') || '<tr><td colspan="9" class="vazio">Sem itens neste edital.</td></tr>'}</tbody></table>
      </div>`;

    ligarComuns(view);
    $('#btnIrGar').onclick = () => irParaAba('garimpo');
    view.querySelectorAll('[data-cu]').forEach(el => el.onchange = () => salvarEstado(st => st.readequada.itens[+el.dataset.cu].custoUnit = +el.value));
    const comp = (st, idx) => { const it = st.readequada.itens[idx]; it.composicao = Mo.contas(it, 0).comp.map(x => ({ ...x })); return it; };
    const somar = it => { it.custoUnit = Math.round(it.composicao.reduce((a, x) => a + (+x.v || 0), 0) * 100) / 100; };
    view.querySelectorAll('[data-cg]').forEach(el => el.onchange = () => salvarEstado(st => {
      const [i, j, k] = el.dataset.cg.split(':'), it = comp(st, +i);
      it.composicao[+j][k] = k === 'v' ? +el.value || 0 : el.value; somar(it);
    }));
    view.querySelectorAll('[data-cx]').forEach(b => b.onclick = () => salvarEstado(st => { const [i, j] = b.dataset.cx.split(':'), it = comp(st, +i); it.composicao.splice(+j, 1); somar(it); }));
    view.querySelectorAll('[data-cadd]').forEach(b => b.onclick = () => salvarEstado(st => { const it = comp(st, +b.dataset.cadd); it.composicao.push({ g: 'Outros', d: '', v: 0 }); somar(it); }));
    $('#btnDiligencia').onclick = () => {   // layout Exequibilidade GM (imperium-modelos.js), dados do processo ativo
      if (!itensVis.length) return toast('Sem itens neste lote.');
      Mo.abrir(Mo.exequibilidade(ctxDoc(s, r, itensVis)));
    };
  }

  function renderGarimpo() {
    const view = $('#view-garimpo'); if (!view) return;
    const s = carregarEstado(), g = s.garimpo, r = s.readequada, cfg = s.config, loteSel = lotesDe(r).includes(g.loteFiltro) ? g.loteFiltro : 'TODOS';
    const itensVis = loteSel === 'TODOS' ? r.itens : r.itens.filter(x => x.lote === loteSel);
    // custo-alvo na mesma conta da Exequibilidade (modelo GM): preço − tributos s/ preço − margem mínima
    const cargaTotal = ((+r.aliqTributos || 6.5) + (+cfg.margemMinima || 12)) / 100;
    // achados ficam presos ao edital e ao lote/item (não ao índice, que muda ao remover item ou trocar de edital)
    const chave = it => `${it.lote}.${it.item}`;
    const achados = (g.achados || []).map((a, i) => ({ a, i })).filter(({ a }) => (a.editalId || 'ed_remanso_071') === r.editalId);

    view.innerHTML = `
      <div class="topo"><div><span class="frente">SUPRIMENTOS · PROCURA DE PRODUTOS (ABNT / FSC / CERFLOR)</span><h1>GARIMPO DE PRODUTOS</h1>
        <p class="sub">Especificações técnicas exatas do Termo de Referência, cálculo de custo-alvo máximo e envio direto do fornecedor para a proposta.</p></div>
        <span class="badge-modo">${itensVis.length} ITEM(NS)</span></div>
      ${subabasLote(r, loteSel, 'glote')}
      <div class="caixa filtros">${seletorEdital(s)}</div>
      <div class="caixa"><h2>ITENS DO EDITAL ${esc(r.pregao || '')} × ESPECIFICAÇÕES TÉCNICAS & CUSTO-ALVO (− ${(cargaTotal * 100).toFixed(1).replace('.', ',')}%: tributos + margem mínima)</h2>
        <table><thead><tr><th>Lote/It</th><th>Produto & Especificação Técnica (TR)</th><th>Qtd</th><th>Ofertado/Est.</th><th>Custo-Alvo Máx.</th><th>Garimpar</th></tr></thead>
        <tbody>${itensVis.map(it => {
          const idx = r.itens.indexOf(it), basePreco = +(it.valorPropUnit ?? it.valorEstimadoUnit ?? 0), alvo = basePreco * (1 - cargaTotal);
          const q = encodeURIComponent(it.nome.replace(/\(.*?\)/g,'').trim() + ' atacado');
          return `<tr><td class="num">${esc(it.lote)}.${esc(it.item)}</td><td><b>${esc(it.nome)}</b><br><span class="mini">${esc(it.spec || '')}</span></td>
            <td class="num">${it.qtd} ${esc(it.unidade)}</td><td class="num">${brl(basePreco)}</td><td class="num"><b style="color:var(--teal)">${brl(alvo)}</b></td>
            <td class="num" style="display:flex;gap:5px;flex-wrap:wrap">
              <a target="_blank" href="https://www.google.com/search?tbm=shop&q=${q}"><button type="button" class="leve sm">Shopping ↗</button></a>
              <a target="_blank" href="https://lista.mercadolivre.com.br/${encodeURIComponent(it.nome.replace(/\(.*?\)/g,'').trim().replace(/\s+/g,'-'))}"><button type="button" class="leve sm">ML ↗</button></a>
              <button type="button" class="ok sm" data-sel="${idx}">+ Registrar</button>
            </td></tr>`;
        }).join('') || '<tr><td colspan="6" class="vazio">Sem itens neste edital: cadastre na aba Prop. Readequada.</td></tr>'}</tbody></table>
      </div>
      <div class="g21">
        <div class="caixa"><h2>REGISTRAR PRODUTO GARIMPADO</h2>
          <form id="f-gar" class="filtros">
            <label>Item<select name="itemIdx">${r.itens.map((it,i)=>`<option value="${i}">L${it.lote}.${it.item} — ${esc(it.nome)}</option>`).join('')}</select></label>
            <label>Fornecedor / Fábrica<input name="fornecedor" required placeholder="Fábrica / distribuidora"></label>
            <label>Marca / Modelo<input name="marca" placeholder="Marca ofertada"></label>
            <label>Preço Unit. (R$)<input name="preco" type="number" step="0.01" required></label>
            <label>Frete+Laudo Unit. (R$)<input name="frete" type="number" step="0.01" value="0"></label>
            <label>Contato / Link<input name="link" placeholder="WhatsApp ou URL"></label>
            <button class="ok">+ Salvar Achado</button>
          </form>
        </div>
        <div class="caixa"><h2>ACHADOS REGISTRADOS (${achados.length})</h2>
          <table><thead><tr><th>Item / Marca</th><th>Fornecedor</th><th>Custo Total</th><th>Ação</th></tr></thead>
          <tbody>${achados.map(({ a, i }) => `<tr><td><b>${esc(a.itemNome)}</b><br><span class="mini">${esc(a.marca||'—')}</span></td><td>${esc(a.fornecedor)}</td><td class="num"><b>${brl((+a.preco||0)+(+a.frete||0))}</b></td>
            <td class="num"><button type="button" class="ok sm" data-ap="${i}">Aplicar Custo</button> <button type="button" class="x" data-dg="${i}">✕</button></td></tr>`).join('') || '<tr><td colspan="4" class="vazio">Nenhum achado ainda.</td></tr>'}</tbody></table>
        </div>
      </div>`;

    $('#selProc').onchange = e => salvarEstado(st => trocarEdital(st, e.target.value));
    view.querySelectorAll('[data-glote]').forEach(b => b.onclick = () => salvarEstado(st => st.garimpo.loteFiltro = b.dataset.glote));
    view.querySelectorAll('[data-sel]').forEach(b => b.onclick = () => { const sel = $('#f-gar select[name=itemIdx]'); if (sel) sel.value = b.dataset.sel; $('#f-gar input[name=fornecedor]')?.focus(); });
    $('#f-gar').onsubmit = e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(e.target)), it = r.itens[+d.itemIdx];
      if (!it) return toast('Cadastre os itens do edital na aba Prop. Readequada antes.');
      salvarEstado(st => st.garimpo.achados.unshift({ editalId:r.editalId, itemChave:chave(it), itemNome:`L${it.lote}.${it.item} ${it.nome}`, fornecedor:d.fornecedor, marca:d.marca, preco:+d.preco, frete:+d.frete, link:d.link }));
      toast('Cotação salva no Garimpo!');
    };
    view.querySelectorAll('[data-ap]').forEach(b => b.onclick = () => {
      const a = (g.achados || [])[+b.dataset.ap]; if (!a) return;
      const custo = (+a.preco || 0) + (+a.frete || 0);
      // achado antigo (sem itemChave) guardava o índice: vale só se ainda apontar para o mesmo nome
      const acha = itens => itens.find(x => a.itemChave ? chave(x) === a.itemChave : a.itemNome === `L${x.lote}.${x.item} ${x.nome}`);
      if (!acha(r.itens)) return toast('Esse item não existe mais neste edital.');
      salvarEstado(st => { const it = acha(st.readequada.itens); if (it) { it.custoUnit = custo; if (a.marca) it.marca = a.marca; } });
      toast('Custo e marca aplicados na Prop. Readequada e Exequibilidade!');
    });
    view.querySelectorAll('[data-dg]').forEach(b => b.onclick = () => salvarEstado(st => st.garimpo.achados.splice(+b.dataset.dg, 1)));
  }

  function renderAtual() {
    if ($('#view-readequada')) renderReadequada();
    else if ($('#view-exequibilidade')) renderExequibilidade();
    else if ($('#view-garimpo')) renderGarimpo();
  }
  addEventListener('storage', e => { if (e.key === KEY) renderAtual(); });
  renderAtual();
})();
