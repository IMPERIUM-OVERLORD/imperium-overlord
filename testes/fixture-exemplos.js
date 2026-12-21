/* FIXTURE DE TESTE (20/12/2026): os dados de EXEMPLO de fábrica antigos (Nova Serra, Empresas 2 e 3, ...), só para os
   testes de fluxo (fluxos.py) terem o que clicar. O sistema não usa isto: ele nasce com os dados reais (imperium-real.js).
   Gerado do imperium-motor.js.bak-20261220-real; datas relativas a hoje, como eram. */
window.__fixtureExemplos = () => {
  const window_ = window;
  window.__IMP_ED_071 = {"id": "ed_remanso_071", "orgao": "Prefeitura de Remanso / BA (FME)", "objeto": "PE SRP 071/2026 · Mochilas, estojos, cadernos e agendas escolares (4 Lotes)", "modalidade": "Pregão Eletrônico", "srp": true, "meEpp": true, "valor": 1465692.74, "abertura": "2026-12-10", "fase": "analise", "decisao": "VAI", "motivo": "Lote 02 já cotado pela GM Remanso (R$ 132.999,88). Corrigir prazo 30d->25d e preparar planilha de exequibilidade (<75% Dec. 2970/2023).", "scores": {"obj": 28, "hab": 20, "log": 15, "fin": 12, "comp": 10}, "checklist": [{"txt": "Lotes 02 e 04 exclusivos MEI/ME/EPP", "st": "ok"}, {"txt": "Assinatura digital ICP-Brasil + PDF pesquisável (TCM/BA 1.383/19)", "st": "ok"}, {"txt": "Balanço 2 últimos exercícios obrigatório mesmo ME/EPP (LG/SG/LC > 1)", "st": "at"}, {"txt": "Amostras + Laudos ABNT NBR 10591 / ASTM D1424 em 5 dias úteis", "st": "at"}, {"txt": "Corrigir prazo de entrega na Proposta GM: 30d -> 25d corridos", "st": "no"}, {"txt": "Preparar Planilha de Composição de Custos (pág. 56) para Lote 02 (56,86% < 75%)", "st": "at"}], "riscos": [{"txt": "Proposta GM está com 30 dias na Declaração 5; Edital TR 3.2 exige máximo 25 dias corridos.", "nivel": "alto"}, {"txt": "Lote 02 em 56,86% do estimado (<75% Dec. 2970/2023): pregoeiro pode exigir exequibilidade em 2h.", "nivel": "alto"}, {"txt": "Exige amostras físicas + laudos laboratoriais em Remanso/BA no prazo de 5 dias úteis.", "nivel": "medio"}], "docExigencias": [{"grupo": "Jurídica", "nome": "Contrato Social Consolidado / Registro Comercial / CCMEI", "clausula": "Item 7.1 TR", "assinalado": true, "matchAny": ["contrato social", "ccmei", "registro comercial"]}, {"grupo": "Jurídica", "nome": "RG/CPF ou Procuração do Representante Legal", "clausula": "Item 6.9 / 7.1 TR", "assinalado": true, "matchAny": ["rg/cpf", "procuracao", "representante legal", "identidade"]}, {"grupo": "Fiscal", "nome": "Cartão CNPJ Ativo", "clausula": "Item 7.2, I TR", "assinalado": true, "matchAny": ["cartao cnpj", "cadastro nacional da pessoa juridica"]}, {"grupo": "Fiscal", "nome": "Inscrição Estadual e/ou Municipal", "clausula": "Item 7.2, II TR", "assinalado": true, "matchAny": ["inscricao estadual", "inscricao municipal"]}, {"grupo": "Fiscal", "nome": "CND Federal (Receita/PGFN Unificada)", "clausula": "Item 7.2, III TR", "assinalado": true, "matchAny": ["cnd federal", "pgfn", "receita/pgfn"]}, {"grupo": "Fiscal", "nome": "CND Estadual (sede da licitante)", "clausula": "Item 7.2, IV TR", "assinalado": true, "matchAny": ["cnd estadual", "fazenda estadual"]}, {"grupo": "Fiscal", "nome": "CND Municipal (sede da licitante)", "clausula": "Item 7.2, IV TR", "assinalado": true, "matchAny": ["cnd municipal", "certidao municipal"]}, {"grupo": "Fiscal", "nome": "Certidão FGTS (CRF - Caixa)", "clausula": "Item 7.2, V TR", "assinalado": true, "matchAny": ["fgts", "crf"]}, {"grupo": "Trabalhista", "nome": "Certidão Negativa Débitos Trabalhistas (CNDT)", "clausula": "Item 7.2, VI TR", "assinalado": true, "matchAny": ["cndt", "trabalhista"]}, {"grupo": "Econômica", "nome": "Certidão Negativa de Falência / Recuperação Judicial", "clausula": "Item 7.3, I TR", "assinalado": true, "matchAny": ["falencia", "recuperacao judicial"]}, {"grupo": "Econômica", "nome": "Balanço Patrimonial + DRE (2 últimos exercícios - inclusive ME/EPP!)", "clausula": "Item 7.3, II e II.3 TR", "assinalado": true, "matchAny": ["balanco patrimonial", "ecd", "sped"]}, {"grupo": "Econômica", "nome": "Índices Contábeis assinados por Contador (LG, SG, LC > 1,00 ou PL 5%)", "clausula": "Item 7.3, II.5 TR / Anexo V", "assinalado": true, "matchAny": ["indices contabeis", "liquidez", "ilc"]}, {"grupo": "Técnica", "nome": "Atestado(s) de Capacidade Técnica (mín. 01 equivalente)", "clausula": "Item 6.7.2 / 7.4.1 TR", "assinalado": true, "matchAny": ["atestado"]}, {"grupo": "Técnica", "nome": "Amostras Físicas + Laudos Laboratoriais ABNT/ASTM (5 dias úteis pós-convocação)", "clausula": "Item 12 Edital / 3.7 TR", "assinalado": true, "matchAny": ["laudo", "amostra", "abnt"]}, {"grupo": "Cadastros", "nome": "Declarações Unificadas (Anexo III)", "clausula": "Item 11.14.1 Edital", "assinalado": true, "matchAny": ["declaracoes unificadas", "anexo iii"]}, {"grupo": "Cadastros", "nome": "Declaração ME/EPP (Anexo IV) + Certidão Simplificada Junta Comercial", "clausula": "Item 11.14.2, a e b Edital", "assinalado": true, "matchAny": ["junta comercial", "simplificada", "anexo iv"]}, {"grupo": "Cadastros", "nome": "Formato PDF Pesquisável + Assinatura Digital ICP-Brasil (sem assinatura escaneada)", "clausula": "Item 6.12 / 11.12, I (TCM/BA 1.383/19)", "assinalado": true, "matchAny": ["pdf pesquisavel", "icp-brasil", "certificado digital"]}]};
  window.__IMP_PR_071 = {"id": "pr_remanso_l2", "editalId": "ed_remanso_071", "titulo": "PE 071/2026 · Lote 02 Mochilas e Estojos (GM Remanso)", "orgao": "Prefeitura de Remanso / BA", "empresaId": "1", "etapa": "Revisão", "estimadoOrgao": 233918.88, "prazoPagDias": 30, "margemPlanejada": 14, "itens": [{"nome": "Mochila com rodas", "qtd": 754, "custoUnit": 64.0}, {"nome": "Mochila Escolar", "qtd": 1040, "custoUnit": 39.5}, {"nome": "Estojo Escolar", "qtd": 1794, "custoUnit": 8.6}], "docs": [{"nome": "Proposta Readequada corrigida (25d)", "ok": false}, {"nome": "Planilha Exequibilidade (pág. 56)", "ok": false}, {"nome": "Declarações Anexo III e IV", "ok": true}, {"nome": "Balanço 2 exercícios + índices", "ok": false}, {"nome": "Atestado capacidade técnica", "ok": true}, {"nome": "Laudos ABNT NBR 10591 / ASTM D1424", "ok": false}]};

  const STORAGE_KEY = 'imperium.v2.state';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const brl = v => (isNaN(v) || v == null) ? '—' : Number(v).toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
  const dtBR = d => d ? d.split('-').reverse().join('/') : '—';
  const hojeISO = () => new Date().toISOString().slice(0, 10);
  const addDias = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
  const uid = (p = 'id') => p + '_' + Math.random().toString(36).slice(2, 8);
  const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  function toast(msg) {
    const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg;
    $('#toast-wrap').appendChild(d); setTimeout(() => d.remove(), 4000);
  }
  function prazoImpugnacao(aberturaISO) {
    if (!aberturaISO) return '—';
    const d = new Date(aberturaISO.slice(0, 10) + 'T12:00:00');
    let u = 3; while (u > 0) { d.setDate(d.getDate() - 1); if (d.getDay() !== 0 && d.getDay() !== 6) u--; }
    return dtBR(d.toISOString().slice(0, 10));
  }

  function defaultState() {
    return {
      config: { margemMinima: 12, corteAderencia: 70, despesasAdm: 5, custoCapitalMes: 1.5, aliq1: 6.0, aliq2: 11.33, aliq3: 14.5, metaMensal: 800000 },
      empresas: [
        { id:'1', nome:'G M ESTUMANO COMERCIO LTDA', cnpj:'41.452.284/0001-34', regime:'Simples Nacional', enq:'EPP', teto:4800000, fatAnual:2150000 },
        { id:'2', nome:'Empresa 2', cnpj:'22.333.444/0001-02', regime:'Lucro Presumido', enq:'ME', teto:4800000, fatAnual:1420000 },
        { id:'3', nome:'Empresa 3', cnpj:'33.444.555/0001-03', regime:'Lucro Real', enq:'Normal', teto:null, fatAnual:5900000 }
      ],
      frentes: [
        { n:1, nome:'Oportunidades', aba:'search', agente:'Agente Radar', etapas:['A','A','A','A','A','S'] },
        { n:2, nome:'Fornecedores', aba:'fornecedores', agente:'Agente Compras', etapas:['A','A','A','S','S'] },
        { n:3, nome:'Análise de editais', aba:'editais', agente:'Agente Leitor', etapas:['A','A','A','A','S','S','T'] },
        { n:4, nome:'Formação de preços', aba:'propostas', agente:'Agente Preço', etapas:['A','A','A','S','T'] },
        { n:5, nome:'Assessoria documental', aba:'documentos', agente:'Agente Cofre', etapas:['A','A','A','A','S'] },
        { n:6, nome:'Gestão comercial', aba:'comercial', agente:'Agente Funil', etapas:['A','A','A','S','S','T'] },
        { n:7, nome:'Execução contratual', aba:'contratos', agente:'Agente Contrato', etapas:['A','A','A','A','S','S','S','T'] }
      ],
      editais: [
        window.__IMP_ED_071,
        { id:'ed1', orgao:'Prefeitura de Nova Serra / SC', objeto:'Merenda escolar: fornecimento de hortifrúti', modalidade:'Pregão Eletrônico', srp:true, meEpp:true, valor:680000, abertura:addDias(6), fase:'vai', decisao:'VAI', motivo:'Aderência 91. Fornecedores em SC/PR e atestado cobre 100% do volume.', scores:{obj:28,hab:25,log:18,fin:12,comp:8}, checklist:[{txt:'Objeto e lotes compatíveis',st:'ok'},{txt:'Habilitação jurídica e declarações',st:'ok'},{txt:'Certidões fiscais e trabalhista',st:'ok'},{txt:'Atestado técnico 50%',st:'ok'},{txt:'Balanço patrimonial e índices',st:'ok'},{txt:'Visita técnica dispensada',st:'ok'},{txt:'Garantia não exigida',st:'ok'},{txt:'Prazo entrega 5d úteis',st:'ok'},{txt:'Penalidades padrão',st:'ok'},{txt:'Pagamento até 30 dias',st:'ok'}], riscos:[] },
        { id:'ed2', orgao:'Instituto Federal / PR', objeto:'Serviços continuados de suporte de TI e service desk', modalidade:'Concorrência Eletrônica', srp:false, meEpp:false, valor:2100000, abertura:addDias(14), fase:'analise', decisao:'Pendente', motivo:'', scores:{obj:26,hab:16,log:18,fin:12,comp:4}, checklist:[{txt:'Objeto e lotes',st:'ok'},{txt:'Habilitação jurídica',st:'ok'},{txt:'Certidões fiscais',st:'ok'},{txt:'Atestado 50%: temos 40%',st:'at'},{txt:'Capital social mínimo 10%',st:'ok'},{txt:'Visita técnica obrigatória',st:'at'},{txt:'Garantia de 5%',st:'at'},{txt:'Início em 5 dias (apertado)',st:'at'},{txt:'Exigência ISO 27001 item 9.4',st:'no'},{txt:'Pagamento 30 dias',st:'ok'}], riscos:[{txt:'Exigência de ISO 27001 restringe competição: impugnar até '+prazoImpugnacao(addDias(14)),nivel:'alto'},{txt:'Multa de 20% por atraso, acima do usual.',nivel:'medio'}] },
        { id:'ed3', orgao:'Prefeitura de Vale Alto / SP', objeto:'Limpeza, asseio e conservação predial', modalidade:'Pregão Eletrônico', srp:false, meEpp:false, valor:1240000, abertura:addDias(11), fase:'triagem', decisao:'Pendente', motivo:'', scores:{obj:25,hab:20,log:16,fin:13,comp:6}, checklist:[{txt:'Objeto e lotes',st:'ok'},{txt:'Fiscal e trabalhista',st:'ok'},{txt:'Atestado técnico (conferir)',st:'at'},{txt:'Balanço patrimonial',st:'ok'}], riscos:[{txt:'Validar CCT vigente na planilha.',nivel:'medio'}] },
        { id:'ed4', orgao:'Tribunal Regional / RS', objeto:'Manutenção preventiva e corretiva de ar-condicionado', modalidade:'Pregão Eletrônico', srp:false, meEpp:true, valor:420000, abertura:addDias(5), fase:'vai', decisao:'VAI', motivo:'Aderência 87. Órgão ótimo pagador.', scores:{obj:27,hab:22,log:18,fin:12,comp:8}, checklist:[{txt:'CREA/TRT e atestado ok',st:'ok'},{txt:'Certidões em dia',st:'ok'}], riscos:[] },
        { id:'ed5', orgao:'Governo do Estado / BA', objeto:'Obra de pavimentação asfáltica', modalidade:'Concorrência', srp:false, meEpp:false, valor:3500000, abertura:addDias(20), fase:'descartados', decisao:'NÃO VAI', motivo:'Sem atestado compatível e fora da região logística.', scores:{obj:10,hab:5,log:5,fin:10,comp:2}, checklist:[], riscos:[] }
      ],
      fornecedores: [
        { id:'f1', razao:'Hortifrúti Serra Verde Ltda', cnpj:'14.520.100/0001-10', seg:'Alimentação', ufs:'SC, PR', prazo:2, cndVal:addDias(90), pont:5, qual:4, status:'Aprovado' },
        { id:'f2', razao:'Ceasa Norte Distribuidora', cnpj:'23.810.220/0001-44', seg:'Alimentação', ufs:'SC, PR, RS', prazo:1, cndVal:addDias(45), pont:4, qual:4, status:'Aprovado' },
        { id:'f3', razao:'Frutas do Vale Atacado', cnpj:'31.902.450/0001-88', seg:'Alimentação', ufs:'SC', prazo:3, cndVal:addDias(10), pont:4, qual:3, status:'Em avaliação' },
        { id:'f4', razao:'Clima Total Refrigeração', cnpj:'42.111.890/0001-22', seg:'Manutenção', ufs:'RS, SC', prazo:5, cndVal:addDias(120), pont:4, qual:5, status:'Aprovado' },
        { id:'f5', razao:'Limpa Mais Distribuidora', cnpj:'55.309.770/0001-65', seg:'Limpeza', ufs:'SP', prazo:4, cndVal:addDias(-5), pont:2, qual:3, status:'Bloqueado' }
      ],
      cotacoes: [
        { id:'cot1', editalId:'ed1', item:'Banana prata (kg)', qtd:18000, ofertas:[{fornecedorId:'f1',preco:3.70,frete:0.20,prazo:2},{fornecedorId:'f2',preco:3.90,frete:0.25,prazo:1},{fornecedorId:'f3',preco:4.10,frete:0.30,prazo:3}] },
        { id:'cot2', editalId:'ed1', item:'Tomate selecionado (kg)', qtd:12500, ofertas:[{fornecedorId:'f1',preco:4.95,frete:0.25,prazo:2},{fornecedorId:'f2',preco:5.15,frete:0.25,prazo:1},{fornecedorId:'f3',preco:5.40,frete:0.30,prazo:3}] }
      ],
      propostas: [
        window.__IMP_PR_071,
        { id:'pr1', editalId:'ed1', titulo:'Merenda escolar: hortifrúti · PE 041/2026', orgao:'Prefeitura de Nova Serra / SC', empresaId:'1', etapa:'Revisão', estimadoOrgao:680000, prazoPagDias:30, margemPlanejada:18,
          itens:[{nome:'Banana prata (kg)',qtd:18000,custoUnit:3.90},{nome:'Tomate selecionado (kg)',qtd:12500,custoUnit:5.20},{nome:'Alface crespa (un.)',qtd:40000,custoUnit:1.80},{nome:'Batata inglesa (kg)',qtd:22000,custoUnit:4.10}],
          docs:[{nome:'Proposta assinada',ok:true},{nome:'Planilha BDI',ok:true},{nome:'Declaração ME/EPP',ok:true},{nome:'Catálogo técnico',ok:false},{nome:'Atestado técnico',ok:true},{nome:'Certidões em dia',ok:true}] },
        { id:'pr2', editalId:'ed4', titulo:'Manutenção ar-condicionado · PE 19/2026', orgao:'Tribunal Regional / RS', empresaId:'2', etapa:'Enviada', estimadoOrgao:420000, prazoPagDias:30, margemPlanejada:16,
          itens:[{nome:'Manutenção preventiva (equip.)',qtd:240,custoUnit:450},{nome:'Peças e insumos (lote)',qtd:1,custoUnit:145000}],
          docs:[{nome:'Proposta assinada',ok:true},{nome:'Planilha BDI',ok:true},{nome:'Declaração ME/EPP',ok:true},{nome:'Registro CREA',ok:true},{nome:'Atestado técnico',ok:true},{nome:'Certidões em dia',ok:true}] }
      ],
      documentos: [
        { id:'d1', emp:'1', nome:'CND Federal (Receita/PGFN)', grupo:'Fiscal', emissao:addDias(-60), validade:addDias(120), obs:'Regular' },
        { id:'d2', emp:'1', nome:'Certidão FGTS (CRF)', grupo:'Fiscal', emissao:addDias(-20), validade:addDias(10), obs:'Vence em <= 15d' },
        { id:'d3', emp:'1', nome:'Certidão Trabalhista (CNDT)', grupo:'Trabalhista', emissao:addDias(-50), validade:addDias(130), obs:'Regular' },
        { id:'d4', emp:'1', nome:'Certidão Municipal', grupo:'Fiscal', emissao:addDias(-95), validade:addDias(-4), obs:'Emitir nova guia' },
        { id:'d5', emp:'1', nome:'Certidão de Falência', grupo:'Econômica', emissao:addDias(-15), validade:addDias(45), obs:'TJ estadual' },
        { id:'d6', emp:'1', nome:'Balanço Patrimonial 2025', grupo:'Econômica', emissao:'2026-04-30', validade:'2027-04-30', obs:'ILC 2,4 · ILG 2,1' },
        { id:'d7', emp:'1', nome:'Contrato Social Consolidado', grupo:'Jurídica', emissao:'2025-03-12', validade:'', obs:'Sem vencimento' },
        { id:'d8', emp:'1', nome:'Atestado Técnico · Merenda Escolar', grupo:'Técnica', emissao:'2026-06-18', validade:'', obs:'Acervo: 65 ton/ano' },
        { id:'d9', emp:'1', nome:'Cadastro SICAF', grupo:'Cadastros', emissao:addDias(-10), validade:addDias(170), obs:'Níveis I–VI ok' },
        { id:'d10', emp:'2', nome:'CND Federal (Empresa 2)', grupo:'Fiscal', emissao:addDias(-30), validade:addDias(150), obs:'Regular' },
        { id:'d11', emp:'3', nome:'Balanço Patrimonial (Empresa 3)', grupo:'Econômica', emissao:'2026-04-30', validade:'2027-04-30', obs:'Lucro Real' }
      ],
      historicoComercial: [
        { id:'h1', orgao:'Prefeitura de Nova Serra / SC', objeto:'Gêneros alimentícios secos', nossoPreco:342000, precoVencedor:342000, vencedor:'Nossa Empresa', resultado:'Ganha', motivo:'Melhor cotação + ME/EPP', licao:'Cotar com 10d de antecedência garante 4% de margem extra.', desconto:-14 },
        { id:'h2', orgao:'Prefeitura de Lagoa Clara / GO', objeto:'Material de escritório', nossoPreco:88150, precoVencedor:79400, vencedor:'Concorrente A', resultado:'Perdida', motivo:'Preço acima do vencedor', licao:'Só entrar com frete CIF direto do distribuidor.', desconto:-18 },
        { id:'h3', orgao:'Câmara Municipal de Pinheiros / SP', objeto:'Equipamentos de áudio', nossoPreco:156000, precoVencedor:149000, vencedor:'Concorrente B', resultado:'Perdida', motivo:'Atestado insuficiente', licao:'Somar atestados antes da sessão.', desconto:-12 },
        { id:'h4', orgao:'SAAE de Bela Vista / MS', objeto:'Produtos químicos ETA', nossoPreco:225000, precoVencedor:225000, vencedor:'Nossa Empresa', resultado:'Ganha', motivo:'Margem protegida no piso', licao:'Manter custo financeiro de 30d no BDI.', desconto:-11 },
        { id:'h5', orgao:'Hospital Regional Sul / PR', objeto:'Higiene hospitalar', nossoPreco:410000, precoVencedor:365000, vencedor:'Concorrente C', resultado:'Perdida', motivo:'Preço acima do vencedor', licao:'Buscar fábrica direta neste segmento.', desconto:-22 },
        { id:'h6', orgao:'Prefeitura de Porto Verde / SC', objeto:'Uniformes escolares', nossoPreco:198000, precoVencedor:185000, vencedor:'Concorrente A', resultado:'Perdida', motivo:'Inabilitação por documento', licao:'Alerta de 15d obrigatório.', desconto:-16 }
      ],
      orgaosStats: [
        { orgao:'Prefeitura de Nova Serra / SC', editaisAno:14, ganhos:3, pag:'em dia' },
        { orgao:'Tribunal Regional / RS', editaisAno:9, ganhos:2, pag:'em dia' },
        { orgao:'SAAE de Bela Vista / MS', editaisAno:6, ganhos:1, pag:'atrasa 30 d' }
      ],
      contratos: [
        { id:'c1', emp:'1', numero:'12/2026', tipo:'Ata SRP', orgao:'Prefeitura de Nova Serra / SC', objeto:'Gêneros alimentícios secos', valorTotal:342000, valorConsumido:285000, inicio:'2026-03-01', fim:addDias(42), reajuste:'IPCA' },
        { id:'c2', emp:'1', numero:'31/2026', tipo:'Contrato', orgao:'Tribunal Regional / RS', objeto:'Manutenção predial preventiva', valorTotal:389900, valorConsumido:195000, inicio:'2026-04-15', fim:addDias(180), reajuste:'INPC' },
        { id:'c3', emp:'2', numero:'07/2026', tipo:'Ata SRP', orgao:'SAAE de Bela Vista / MS', objeto:'Produtos químicos para ETA', valorTotal:225000, valorConsumido:192000, inicio:'2026-02-01', fim:addDias(35), reajuste:'IPCA' },
        { id:'c4', emp:'3', numero:'44/2026', tipo:'Contrato', orgao:'Instituto Federal / PR', objeto:'Infraestrutura de rede e TI', valorTotal:1980000, valorConsumido:640000, inicio:'2026-06-01', fim:addDias(520), reajuste:'IGP-M' }
      ],
      faturas: [
        { id:'fat1', emp:'1', nf:'NF 0142', cliente:'Prefeitura de Nova Serra / SC', contrato:'12/2026', valor:48200, custoReal:39100, emissao:addDias(-35), vencimento:addDias(-10), dataPag:addDias(-12), pago:true },
        { id:'fat2', emp:'1', nf:'NF 0151', cliente:'Tribunal Regional / RS', contrato:'31/2026', valor:32490, custoReal:25900, emissao:addDias(-22), vencimento:addDias(-3), dataPag:'', pago:false },
        { id:'fat3', emp:'2', nf:'NF 0158', cliente:'SAAE de Bela Vista / MS', contrato:'07/2026', valor:18750, custoReal:15100, emissao:addDias(-10), vencimento:addDias(20), dataPag:'', pago:false },
        { id:'fat4', emp:'3', nf:'NF 0160', cliente:'Instituto Federal / PR', contrato:'44/2026', valor:61300, custoReal:49650, emissao:addDias(-40), vencimento:addDias(-15), dataPag:addDias(-14), pago:true }
      ]
    };
  }


  const s = defaultState(); s.dadosReais = 1;   // a migração dos dados reais não mexe nesta fixture
  return s;
};
