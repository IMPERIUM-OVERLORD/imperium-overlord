# -*- coding: utf-8 -*-
"""Saber do OVERLORD (20/12/2026): regras CURADAS dos manuais, escritas para o LICITANTE ganhar.
Cada regra: (título, orientação, fonte, página, base legal). Página = a impressa no manual (TCU) ou a do PDF (demais).
Nada aqui é inventado: cada linha saiu de um trecho lido do manual citado. Regenerar: python3 -I saber/gerar_saber.py
"""

FONTES = {
    'tcu': {'sigla': 'TCU', 'titulo': 'Licitações e Contratos: Orientações e Jurisprudência do TCU (5ª ed., 2025)', 'paginas': 1042,
            'url': 'https://licitacoesecontratos.tcu.gov.br/wp-content/uploads/sites/11/2026/02/Manual-versao-SECOM-publicada-no-site-VERSAO-FINAL-ATUALIZADA-1_compressed-1.pdf'},
    'boas': {'sigla': 'SEGES', 'titulo': 'Manual de Orientações e Boas Práticas na Nova Lei de Licitações (Compras.gov.br, v.01 abr/2025)', 'paginas': 429,
             'url': 'https://www.gov.br/compras/pt-br/acesso-a-informacao/manuais/manual-governanca-nas-contratacoes/manual-de-boas-praticas-em-contratacoes-publicas.pdf'},
    'trt2': {'sigla': 'TRT2', 'titulo': 'Manual de Compras e Licitações do TRT-2 (4ª ed. revisada, dez/2025)', 'paginas': 80,
             'url': 'https://ww2.trt2.jus.br/fileadmin/licitacoes/manuais/Manual_Compras_Licitacoes.pdf'},
    'enap': {'sigla': 'ENAP', 'titulo': 'Curso Básico de Licitações Públicas: enfrentando e vencendo tabus (ENAP)', 'paginas': 70,
             'aviso': 'Escrito na Lei 8.666/1993 (revogada): serve só como contexto, nunca como regra vigente.',
             'url': 'https://repositorio.enap.gov.br/server/api/core/bitstreams/b6d49dae-1374-4621-b9a2-6f35752d26d4/content'},
    'senado': {'sigla': 'SENADO', 'titulo': 'Licitações e Contratos Administrativos: teoria e jurisprudência (Victor Amorim, Senado Federal, 2017)', 'paginas': 245,
               'aviso': 'Escrito na Lei 8.666 e na Lei 10.520 (revogadas): entra só o que segue valendo por jurisprudência do TCU ou pela LC 123; prazos e percentuais, conferir na 14.133.',
               'url': 'https://www2.senado.leg.br/bdsf/bitstream/handle/id/533714/licitacoes_e_contratos_administrativos_1ed.pdf'},
}

# tema: (título, região do cérebro, abas onde a regra ajuda)
TEMAS = {
    'edital':     ('Edital, impugnação e exigências', 'linguagem', ['edital', 'editais', 'search']),
    'proposta':   ('Proposta, prazos e lances', 'premotor', ['edital', 'propostas', 'readequada', 'editais']),
    'exequib':    ('Aceitabilidade e exequibilidade', 'orbitofrontal', ['exequibilidade', 'readequada', 'propostas']),
    'preco':      ('Como o órgão estima o preço', 'hipocampo', ['search', 'propostas', 'garimpo', 'fornecedores']),
    'desempate':  ('Desempate, ME/EPP e negociação', 'prefrontal', ['edital', 'propostas', 'empresa', 'readequada']),
    'habilit':    ('Habilitação e saneamento', 'tronco', ['edital', 'documentos', 'empresa']),
    'recurso':    ('Recursos e intenção de recorrer', 'social', ['editais', 'comercial', 'readequada']),
    'sancao':     ('Infrações e sanções', 'hipotalamo', ['contratos', 'empresa', 'documentos']),
    'srp':        ('Registro de preços e ata', 'recompensa', ['contratos', 'comercial']),
    'contrato':   ('Contrato, garantia e execução', 'recompensa', ['contratos', 'fornecedores']),
    'pagamento':  ('Pagamento e equilíbrio econômico', 'orbitofrontal', ['financeiro', 'contratos']),
    'direta':     ('Contratação direta (dispensa e inexigibilidade)', 'modopadrao', ['search', 'prospeccao']),
}

REGRAS = {
 'edital': [
  ('Impugnar ou pedir esclarecimento: até 3 dias úteis antes', 'Qualquer pessoa pode impugnar o edital ou pedir esclarecimento até 3 dias úteis antes da abertura; a resposta sai em até 3 dias úteis no site oficial. Leu o edital e achou exigência ilegal? Impugne dentro do prazo, depois não adianta reclamar.', 'tcu', 504, 'Lei 14.133, art. 164'),
  ('Alteração do edital tem de ser divulgada', 'Alteração no edital depois da publicação, sem divulgação aos licitantes, pode anular o certame se prejudicar a formulação das propostas. Acompanhe as republicações do edital até a véspera.', 'tcu', 502, 'Jurisprudência TCU'),
  ('Atestado só nas parcelas de maior relevância', 'O edital só pode exigir atestado das parcelas de maior relevância ou valor significativo (cada uma com 4% ou mais do valor estimado) e com quantidade mínima de até 50% dessas parcelas. Exigiu mais? É motivo de impugnação.', 'tcu', 592, 'Lei 14.133, art. 67, §§ 1º e 2º'),
  ('Exigência de habilitação precisa de justificativa', 'As exigências de qualificação técnica e econômico-financeira devem estar motivadas no processo (parcelas de maior relevância, índices). Exigência sem justificativa abre espaço para impugnação ou recurso.', 'tcu', 572, 'Lei 14.133, art. 18, IX'),
  ('Licitação exclusiva ME/EPP até R$ 80 mil', 'Itens de até R$ 80.000,00 devem ser exclusivos para microempresas e empresas de pequeno porte. Para a GM (EPP), esses itens tiram as grandes da disputa.', 'tcu', 448, 'LC 123/2006, art. 48, I'),
  ('Cota de até 25% para ME/EPP em bens divisíveis', 'Na compra de bens divisíveis, o edital deve reservar cota de até 25% do objeto para ME/EPP. Foi o caso do Lote 02 do PE 071 (cota ME/EPP).', 'tcu', 272, 'LC 123/2006, art. 48, III'),
  ('Subcontratação de ME/EPP pode ser exigida', 'Em obras e serviços, o edital pode exigir que o vencedor (não ME/EPP) subcontrate ME/EPP; os pagamentos dessa parte podem ir direto à subcontratada. Oportunidade de entrar como subcontratada.', 'tcu', 845, 'LC 123/2006, art. 48, II'),
  ('Objeto divisível: adjudicação por item', 'Súmula TCU 247: é obrigatório admitir adjudicação por item, e não por preço global, quando o objeto é divisível sem prejuízo ao conjunto nem perda de economia de escala. Lote fechado sem justificativa é motivo de impugnação.', 'senado', 48, 'Súmula TCU 247'),
  ('Marca no edital só com justificativa técnica', 'É vedado especificar com características exclusivas ou marca, salvo motivação robusta em parecer técnico (Súmula TCU 270). Especificação que só um produto atende = direcionamento: impugne.', 'senado', 49, 'Súmula TCU 270'),
 ],
 'proposta': [
  ('Prazo mínimo para propostas de bens: 8 dias úteis', 'Na compra de bens por menor preço ou maior desconto, o edital deve dar no mínimo 8 dias úteis entre a divulgação e a abertura (serviços comuns: 10 dias úteis). Edital com prazo menor é impugnável.', 'tcu', 510, 'Lei 14.133, art. 55'),
  ('Habilitação só do vencedor', 'Os documentos de habilitação são exigidos só do licitante vencedor (salvo inversão de fases); os prazos do art. 55 valem para a proposta. Deixe o kit de habilitação pronto antes, porque a convocação vem com prazo curto.', 'tcu', 511, 'Lei 14.133, art. 63'),
  ('Assinatura digital ICP-Brasil', 'É permitida a identificação e assinatura digital por certificado ICP-Brasil; os atos são preferencialmente digitais. Proposta e declarações assinadas com certificado da empresa ou do representante.', 'tcu', 513, 'Lei 14.133, art. 12, § 2º'),
  ('Sempre haverá lances no menor preço', 'É vedado usar só o modo fechado quando o critério for menor preço ou maior desconto: haverá etapa de lances sucessivos. Prepare o piso antes da sessão (aba Exequibilidade).', 'tcu', 197, 'Lei 14.133, art. 56'),
  ('Lance intermediário garante a fila', 'Lances intermediários não dão o 1º lugar, mas melhoram a sua posição: se o 1º for desclassificado ou inabilitado, quem deu lance intermediário assume. Vale dar lance acima do líder para subir de posição.', 'tcu', 523, 'Lei 14.133, art. 56, § 3º'),
  ('Lance errado: dá para excluir em 15 segundos', 'Nas licitações federais (IN SEGES/ME 73/2022), o próprio licitante pode excluir uma única vez o último lance, até 15 segundos após o registro, se for inconsistente ou inexequível. Lance manifestamente inexequível pode ser excluído pelo agente.', 'tcu', 524, 'IN SEGES/ME 73/2022'),
  ('Intervalo mínimo entre lances', 'O edital pode fixar diferença mínima de valor ou percentual entre lances (no PE 071: R$ 100,00 no modo aberto e fechado). Calcule os degraus antes da sessão.', 'tcu', 523, 'Lei 14.133, art. 57'),
  ('O pregoeiro negocia com o 1º colocado', 'Encerrada a disputa, o pregoeiro negocia pelo chat com o 1º colocado de cada lote o valor final e analisa proposta e habilitação. Se o 1º continuar acima do preço máximo e for desclassificado, a negociação passa aos demais, na ordem.', 'trt2', 70, 'Lei 14.133, art. 61'),
  ('Segundo colocado pode virar vencedor', 'Se o vencedor não assinar o contrato ou a ata no prazo, os remanescentes são convocados nas condições da proposta vencedora, com negociação. Fique de olho mesmo em 2º lugar.', 'boas', 175, 'Lei 14.133, art. 90, § 4º'),
  ('O pregoeiro avisa tudo pelo chat', 'Prazo para enviar proposta e documentos, amostras, suspensão e reabertura da sessão: tudo é comunicado pelo chat do sistema. Quem não acompanha o chat perde o prazo.', 'trt2', 69, 'Boas práticas do pregão'),
  ('Preço de referência não é preço máximo', 'O valor estimado (referência) não se confunde com o preço máximo de aceitabilidade; só o preço máximo fixado no edital desclassifica quem fica acima. Leia qual dos dois o edital adotou antes de dar lance.', 'senado', 108, 'Lei 8.666/10.520 (revogadas): vale a jurisprudência'),
  ('Amostra: só do 1º colocado e com critério objetivo', 'Amostra integra a proposta: no pregão, só pode ser pedida ao licitante provisoriamente em 1º lugar, na fase de aceitação, com critérios objetivos de avaliação no edital (Acórdãos 1291/2011 e 2368/2013). Exigida na habilitação é ilegal.', 'senado', 111, 'Jurisprudência TCU'),
  ('Proposta vencida: pode recusar revalidar sem sanção', 'Passado o prazo de validade da proposta sem convocação, o licitante fica liberado; se consultado para prorrogar, pode recusar sem sofrer sanção. Use isso se o custo mudou muito.', 'senado', 113, 'Lei 8.666/10.520 (revogadas): vale a jurisprudência'),
 ],
 'exequib': [
  ('As 5 causas de desclassificação', 'Desclassifica-se a proposta com vício insanável, fora das especificações, com preço inexequível ou acima do orçamento, que não demonstrar exequibilidade quando exigido, ou em desconformidade com o edital. Confira cada uma antes de enviar.', 'tcu', 533, 'Lei 14.133, art. 59'),
  ('75% é presunção RELATIVA', 'O limite de 75% do orçado (obras e serviços de engenharia) é só presunção relativa: a Administração tem de abrir diligência para o licitante demonstrar a exequibilidade (Súmula TCU 262; Acórdão 803/2024). Proposta baixa não cai sozinha.', 'tcu', 535, 'Lei 14.133, art. 59, § 4º; Súmula TCU 262'),
  ('Bens e serviços: indício abaixo de 50%', 'Nas licitações federais de bens e serviços, é indício de inexequibilidade o valor abaixo de 50% do orçado (IN SEGES/ME 73/2022, art. 34). Municípios podem ter regra própria; Remanso (Decreto 2970/2023) usa 75%.', 'boas', 167, 'IN SEGES/ME 73/2022, art. 34'),
  ('Inexequível só depois da diligência', 'A inexequibilidade só é declarada após diligência que comprove que o custo do licitante passa do valor proposto E que não há custo de oportunidade que justifique a oferta. Sem isso, a desclassificação é atacável.', 'tcu', 540, 'Lei 14.133, art. 59, § 2º'),
  ('Custo de oportunidade justifica preço baixo', 'O TCU aceita estratégias comerciais que reduzem ou zeram a margem: quebrar barreiras de concorrentes, aumentar o portfólio, formar fluxo de caixa com o contrato. Use isso na justificativa de exequibilidade.', 'tcu', 536, 'Jurisprudência TCU'),
  ('O ônus da prova é do licitante', 'Na diligência de exequibilidade, quem precisa provar é o licitante. Tenha a planilha de composição de custos pronta (modelo GM, aba Exequibilidade) antes da sessão.', 'boas', 167, 'Lei 14.133, art. 59, § 2º'),
  ('Erro na planilha não desclassifica', 'Erro material ou omissão na planilha de custos não leva à desclassificação: a Administração deve diligenciar a correção, desde que o valor global não aumente (Acórdãos 370/2020 e 1811/2014).', 'tcu', 544, 'Jurisprudência TCU'),
  ('Falta de informação se resolve com diligência', 'É indevido desclassificar ou inabilitar por ausência de informação que pode ser suprida por diligência (arts. 42 § 2º, 59 § 2º e 64). Se acontecer, recorra citando esses artigos.', 'trt2', 70, 'Lei 14.133, arts. 42, 59 e 64'),
  ('Amostra e prova de conceito', 'O melhor colocado pode ter de entregar amostra, passar por exame de conformidade ou prova de conceito, inclusive comparada a um protótipo, às vezes avaliada por instituição indicada no edital. Leve exatamente o produto que vai entregar.', 'tcu', 534, 'Lei 14.133, art. 41, II'),
  ('Revendedor: carta de solidariedade', 'Se você revende ou distribui, a Administração pode pedir, motivadamente, carta de solidariedade do fabricante garantindo a execução. Combine isso com o fornecedor antes de disputar.', 'tcu', 537, 'Lei 14.133, art. 41, IV'),
  ('Presunção relativa vale para qualquer objeto', 'O TCU estende o critério de inexequibilidade de obras a compras e serviços, inclusive no pregão, mas sempre como presunção relativa: o pregoeiro não pode desclassificar de pronto, tem de dar a chance de provar (Súmula 262), salvo preço simbólico ou zero.', 'senado', 110, 'Súmula TCU 262'),
 ],
 'preco': [
  ('De onde vem o valor estimado', 'O órgão estima o preço com os parâmetros do art. 23, § 1º (preços públicos do Compras.gov, contratações similares, mídia especializada e pesquisa com fornecedores), com a priorização da IN SEGES/ME 65/2021. Use as mesmas fontes para prever o estimado e o piso.', 'boas', 79, 'Lei 14.133, art. 23, § 1º; IN 65/2021'),
  ('Pesquisa de Preços do Compras.gov', 'O sistema de pesquisa do Compras.gov (sucessor do Painel de Preços) mostra os preços praticados nos últimos 12 meses, com médias, medianas e recorte por localidade. Consulte antes de cotar: é o que o órgão vê.', 'boas', 79, 'IN SEGES/ME 65/2021'),
  ('Preço acima do orçamento desclassifica', 'Proposta que permanece acima do orçamento estimado é desclassificada (art. 59, III). Na negociação, o pregoeiro pede para baixar até o valor aceitável.', 'tcu', 533, 'Lei 14.133, art. 59, III'),
 ],
 'desempate': [
  ('Empate ficto: ME/EPP até 5% acima no pregão', 'No pregão, a proposta de ME/EPP até 5% acima da melhor é considerada empatada (10% nas outras modalidades), e a ME/EPP pode cobrir o melhor preço. É a maior arma da GM como EPP.', 'tcu', 447, 'LC 123/2006, arts. 44 e 45'),
  ('Ordem legal do desempate', 'Empate: 1) disputa final com nova proposta; 2) desempenho contratual prévio; 3) ações de equidade entre homens e mulheres; 4) programa de integridade. Esses critérios não afastam a preferência da ME/EPP.', 'tcu', 557, 'Lei 14.133, art. 60'),
  ('Contrato bem cumprido vira vantagem', 'O desempenho em contratos anteriores com a Administração é o 2º critério de desempate e consulta os registros cadastrais. Cada ata bem executada vale ponto na próxima disputa.', 'tcu', 556, 'Lei 14.133, art. 60, II'),
  ('Regularidade fiscal da ME/EPP: 5 dias úteis', 'A ME/EPP apresenta a documentação fiscal e trabalhista mesmo com restrição; se for declarada vencedora, tem 5 dias úteis, prorrogáveis por igual período, para regularizar.', 'tcu', 602, 'LC 123/2006, art. 43, § 1º'),
  ('Enquadramento ME/EPP é conferido', 'A condição de ME/EPP é comprovada por certidões da Receita e da Junta Comercial; havendo indício de que a empresa não se enquadra, o pregoeiro diligencia. Vigie o faturamento perto do teto (aba Empresa).', 'trt2', 71, 'LC 123/2006'),
  ('Empate ficto: 5 minutos para cobrir', 'No pregão, a ME/EPP em empate ficto é convocada a dar nova proposta em até 5 minutos após o fim dos lances, sob pena de preclusão. Esteja online e com o piso calculado na hora.', 'senado', 116, 'LC 123/2006, art. 45'),
  ('ME/EPP local: prioridade de até 10%', 'O edital pode dar prioridade à ME/EPP sediada local ou regionalmente, até 10% do melhor preço válido (faculdade do órgão). Vale mirar editais da própria região.', 'senado', 118, 'LC 123/2006, art. 48, § 3º'),
 ],
 'habilit': [
  ('As 4 habilitações', 'Habilitação jurídica, técnica, fiscal/social/trabalhista e econômico-financeira: só as indispensáveis à garantia do cumprimento das obrigações. Monte o cofre da aba Documentos nessa ordem.', 'boas', 175, 'Lei 14.133, art. 62'),
  ('FGTS e INSS nunca são dispensados', 'Mesmo quando a documentação de habilitação é dispensada, a prova de regularidade com o FGTS e a Seguridade Social continua exigida (salvo calamidade nacional). Essas duas nunca podem estar vencidas.', 'tcu', 569, 'CF, art. 195, § 3º; Lei 14.133, art. 68'),
  ('Depois de entregar, só diligência', 'Entregues os documentos, não se substitui nem se junta documento novo, salvo em diligência para complementar informação sobre fato que já existia na abertura do certame.', 'tcu', 574, 'Lei 14.133, art. 64; IN 73/2022, art. 39, § 4º'),
  ('Documento esquecido pode entrar na diligência', 'A vedação a documento novo NÃO alcança documento ausente que comprova condição que o licitante já tinha quando apresentou a proposta: deve ser pedido e avaliado (Acórdãos 1211/2021 e 2443/2021). Inabilitado por documento esquecido? Peça diligência e recorra.', 'tcu', 543, 'Lei 14.133, art. 64; Ac. 1211/2021-Plenário'),
  ('O pregoeiro consulta CEIS e SICAF', 'Na análise, o pregoeiro consulta o Cadastro de Empresas Inidôneas e Suspensas (CEIS/CGU) e o SICAF. Mantenha o SICAF atualizado e confira o CEIS da própria empresa.', 'trt2', 70, 'Lei 14.133, art. 91, § 4º'),
  ('Vínculo do responsável técnico', 'O vínculo do profissional pode ser comprovado por carteira de trabalho, contrato social (sócio), contrato de prestação de serviço ou declaração de contratação futura (Acórdão 1450/2022).', 'tcu', 596, 'Jurisprudência TCU'),
  ('Balanço provisório não serve', 'Balancete ou balanço provisório não substitui as demonstrações contábeis exigidas. Empresa criada no exercício pode usar o balanço de abertura.', 'tcu', 607, 'Lei 14.133, arts. 65, § 1º e 69'),
  ('Índices usuais: LG, SG e LC acima de 1', 'A boa situação financeira costuma ser medida por Liquidez Geral, Solvência Geral e Liquidez Corrente maiores que 1, sobre os 2 últimos exercícios (o PE 071 exigiu o balanço de 2 exercícios mesmo da ME/EPP).', 'tcu', 608, 'Lei 14.133, art. 69'),
  ('Relação de compromissos assumidos', 'Pode ser exigida a relação dos compromissos que reduzem a capacidade econômico-financeira (só a parte a executar dos contratos). Mantenha a aba Contratos com o saldo de cada ata atualizado.', 'tcu', 609, 'Lei 14.133, art. 69, § 3º'),
  ('Erro material se corrige; erro substancial não', 'Erro material (cálculo, grafia, numeração) admite saneamento por diligência; erro substancial (documento não entregue, produto fora da especificação) não (Acórdãos 4650/2010, 300/2016). Revise substância; forma se conserta.', 'senado', 102, 'Jurisprudência TCU'),
  ('Atestado datado depois da abertura vale', 'Atestado de capacidade técnica é declaratório de condição preexistente: não se inabilita por estar datado depois da abertura do certame (Acórdão 2627/2013-Plenário).', 'senado', 104, 'Ac. TCU 2627/2013-Plenário'),
  ('Diligência pode juntar certidão de fato anterior', 'O TCU considerou regular a juntada, por diligência, de comprovante de regularidade fiscal que já existia na data da sessão (Acórdão 1758/2003). Licitação não é gincana de formalismo.', 'senado', 104, 'Ac. TCU 1758/2003-Plenário'),
 ],
 'recurso': [
  ('Intenção de recorrer: no mínimo 1 hora', 'Declarado o vencedor, abre-se prazo para manifestar intenção de recurso, que deve ser de no mínimo 1 hora (salvo exceção justificada). Fique online até o fim da sessão.', 'trt2', 71, 'Lei 14.133, art. 165, § 1º'),
  ('Razões do recurso: 3 dias úteis', 'O recurso contra julgamento das propostas ou habilitação/inabilitação tem prazo de 3 dias úteis da intimação ou da ata. A fase recursal é única: conta da ata de habilitação.', 'tcu', 617, 'Lei 14.133, art. 165, I'),
  ('Intenção não pode ser barrada pelo mérito', 'A intenção de recurso só pode ser recusada se faltar pressuposto (sucumbência, tempestividade, legitimidade, interesse e motivação). O pregoeiro não julga o mérito antes das razões.', 'trt2', 71, 'Lei 14.133, art. 165'),
  ('Prazos da decisão do recurso', 'Quem decidiu tem 3 dias úteis para reconsiderar; se não reconsiderar, sobe à autoridade superior, que decide em até 10 dias úteis.', 'tcu', 619, 'Lei 14.133, art. 165, § 2º'),
  ('Direito de ver os documentos', 'É assegurada vista dos elementos indispensáveis à defesa dos seus interesses. Peça os documentos do concorrente para fundamentar o recurso.', 'tcu', 616, 'Lei 14.133, art. 165, § 5º'),
  ('Recurso fora do prazo não é conhecido', 'Recurso intempestivo, de quem não é legitimado ou dirigido a órgão incompetente não é conhecido (neste último caso, o prazo é devolvido). Acolhido, só se invalida o ato que não pode ser aproveitado.', 'tcu', 618, 'Lei 14.133, art. 165'),
  ('Quem pode recorrer', 'Só recorre quem perdeu (sucumbência): o vencedor não recorre da decisão que o declarou vencedor, e não cabe recorrer da desclassificação de terceiros. A intenção deve trazer a motivação, sucinta e objetiva.', 'senado', 131, 'Jurisprudência TCU'),
  ('Contrarrazões no mesmo prazo', 'Os demais licitantes podem apresentar contrarrazões no mesmo número de dias, contados do fim do prazo do recorrente. Ganhou e alguém recorreu? Defenda a vitória nas contrarrazões.', 'senado', 130, 'Lei 8.666/10.520 (revogadas): vale a jurisprudência'),
 ],
 'sancao': [
  ('Impedimento até 3 anos, inidoneidade de 3 a 6', 'Impedimento de licitar e contratar: até 3 anos, no ente que aplicou. Declaração de inidoneidade: de 3 a 6 anos, em todos os entes. Uma sanção pode tirar a empresa do mercado.', 'tcu', 631, 'Lei 14.133, art. 156'),
  ('Sanção exige processo e defesa de 15 dias úteis', 'Impedimento e inidoneidade só após processo de responsabilização com comissão de 2 ou mais servidores estáveis e defesa em 15 dias úteis da intimação.', 'tcu', 911, 'Lei 14.133, art. 158'),
  ('Recurso contra sanção suspende a sanção', 'Contra advertência, multa e impedimento cabe recurso; contra inidoneidade, pedido de reconsideração. Ambos têm efeito suspensivo até a decisão final.', 'tcu', 909, 'Lei 14.133, arts. 166 e 167'),
  ('Atraso na entrega gera multa', 'Atraso injustificado gera multa de mora conforme o edital e o contrato, que pode virar compensatória com extinção do contrato. No PE 071 o prazo é de 25 dias corridos por ordem de fornecimento.', 'tcu', 911, 'Lei 14.133, arts. 155, VII e 162'),
  ('Declaração falsa custa caro', 'Sanção por declaração ou documento falso só se reabilita com programa de integridade implantado. Nunca declarar o que não é verdade (enquadramento ME/EPP, prazos, capacidade).', 'tcu', 635, 'Lei 14.133, art. 163, parágrafo único'),
  ('Sanção não rompe contrato em curso sozinha', 'A sanção tem efeito para frente (ex nunc): não rescinde automaticamente os contratos já celebrados, embora a Administração possa extingui-los nos casos legais.', 'tcu', 633, 'Jurisprudência TCU'),
 ],
 'srp': [
  ('Ata vale 1 ano, prorrogável por mais 1', 'A ata de registro de preços vale 1 ano e pode ser prorrogada por igual período se o preço continuar vantajoso (mesmo reajustado). Ata do PE 071: vigência conta da assinatura.', 'tcu', 669, 'Lei 14.133, art. 84'),
  ('Ata não aumenta quantidade', 'Não se faz acréscimo nos quantitativos da ata; o órgão gerenciador pode só remanejar quantidades entre participantes.', 'tcu', 669, 'Decreto 11.462/2023'),
  ('Carona: vender a mesma ata para outros órgãos', 'Órgão que não participou pode aderir à ata (carona) se justificar a vantagem e os preços estiverem compatíveis com o mercado, com aceite do gerenciador E do fornecedor. A ata vencida pode render mais vendas.', 'tcu', 663, 'Lei 14.133, art. 86, § 2º'),
  ('Cadastro de reserva: entrar no preço do vencedor', 'Outros fornecedores podem registrar preço igual ao do vencedor e entram na fila de contratação na ordem de classificação. Não ganhou? Aceite cotar no preço do vencedor.', 'tcu', 670, 'Lei 14.133, art. 82, VII'),
  ('SRP compra sob demanda', 'No registro de preços o órgão não é obrigado a comprar todo o quantitativo: compra conforme a necessidade durante a vigência. Planeje estoque e caixa por ordem de fornecimento, não pelo total da ata.', 'tcu', 659, 'Lei 14.133, art. 83'),
  ('Preço de mercado caiu: reduzir ou sair sem multa', 'Se o preço registrado ficar acima do mercado, o gerenciador convoca para negociar; quem não aceitar reduzir é liberado do compromisso sem penalidade.', 'senado', 161, 'Lei 8.666/10.520 (revogadas): vale a jurisprudência'),
  ('Custo subiu: pedir liberação antes do pedido', 'Se o mercado subir e o fornecedor não puder cumprir, pode ser liberado sem penalidade se comunicar ANTES do pedido de fornecimento, com comprovantes. Acompanhe o custo do insumo durante a ata.', 'senado', 161, 'Lei 8.666/10.520 (revogadas): vale a jurisprudência'),
 ],
 'contrato': [
  ('Garantia só se prevista', 'Garantia contratual só se estiver no edital e na minuta: caução em dinheiro ou títulos, seguro-garantia ou fiança bancária. No seguro-garantia, o prazo mínimo para apresentar é de 1 mês da homologação, antes da assinatura.', 'tcu', 803, 'Lei 14.133, arts. 96 a 98'),
  ('Garantia volta após a execução', 'A garantia é liberada após a fiel execução do contrato (ou extinção por culpa exclusiva da Administração); em dinheiro, devolvida com atualização monetária.', 'tcu', 1004, 'Lei 14.133, art. 100'),
  ('Subcontratação só parcial', 'Subcontratar só parte do objeto e até o limite autorizado; subcontratação total é proibida, e o contratado continua responsável pela parte subcontratada.', 'tcu', 844, 'Lei 14.133, art. 122'),
  ('Matriz de riscos define quem paga o imprevisto', 'A matriz de alocação de riscos é cláusula do contrato: diz quais eventos ficam com a Administração e quais com o contratado. Leia antes de dar lance.', 'trt2', 69, 'Lei 14.133, art. 103'),
 ],
 'pagamento': [
  ('NF de fornecimento vai com a entrega', 'Em contratos de fornecimento a nota fiscal é entregue junto com os produtos; nos demais, emitida com o valor apurado pela fiscalização.', 'tcu', 895, 'Manual TCU, item 6.1.7'),
  ('Parcela incontroversa pode ser faturada', 'Havendo controvérsia sobre quantidade ou qualidade, o contratado pode emitir nota fiscal da parcela incontroversa e receber por ela.', 'tcu', 895, 'Lei 14.133, art. 143'),
  ('Pagamento em ordem cronológica', 'A despesa liquidada entra na fila de pagamentos por ordem cronológica (marco: data da liquidação), separada por categoria (fornecimento de bens é uma delas). A ordem só muda nos casos do art. 141, § 1º, com justificativa.', 'tcu', 896, 'Lei 14.133, art. 141'),
  ('Contratos pequenos: prazos pela metade', 'Em contratações até o limite do art. 75, II, os prazos de liquidação e pagamento do regulamento são reduzidos pela metade.', 'tcu', 896, 'Lei 14.133, art. 75, II'),
  ('Pagamento antecipado é proibido', 'Em regra o pagamento só ocorre após o recebimento do objeto e a nota fiscal; antecipação só nas exceções legais (economia significativa ou condição indispensável), prevista no edital.', 'tcu', 898, 'Lei 14.133, art. 145'),
  ('Atraso de pagamento acima de 2 meses', 'Com atraso de pagamento acima de 2 meses (ou suspensão da execução por mais de 3 meses), o contratado pode suspender suas obrigações até normalizar ou pedir a extinção, com reequilíbrio.', 'tcu', 1003, 'Lei 14.133, art. 137, § 2º e § 3º'),
  ('Reequilíbrio só para álea extraordinária', 'O reequilíbrio cabe por fatos imprevisíveis ou previsíveis de consequências incalculáveis (álea extraordinária), respeitada a matriz de riscos: risco alocado ao contratado não dá reequilíbrio.', 'tcu', 948, 'Lei 14.133, art. 124, II, d'),
  ('Alteração precisa de fato superveniente', 'Alterações contratuais devem ter estudos técnicos que mostrem fatos supervenientes à licitação (Acórdão 170/2018). Guarde provas (notas, índices) de cada aumento de custo.', 'tcu', 932, 'Lei 14.133, art. 124'),
  ('Critério de reajuste é obrigatório', 'O TCU entende que o edital e o contrato devem trazer o critério de reajuste mesmo com vigência até 12 meses. Edital sem índice de reajuste merece esclarecimento ou impugnação.', 'senado', 202, 'Jurisprudência TCU'),
 ],
 'direta': [
  ('Licitação é regra, compra direta é exceção', 'A Administração compra por licitação (pregão, concorrência, diálogo competitivo) e, por exceção, por compra direta: dispensa ou inexigibilidade. Dispensas eletrônicas são porta de entrada para empresa nova.', 'trt2', 72, 'CF, art. 37, XXI; Lei 14.133, arts. 72 a 75'),
  ('O comprador é a ponte da área demandante', 'A área de compras liga a necessidade da área demandante à contratação. Entender quem pede o produto ajuda a esclarecer o edital e a vender (contexto; curso na Lei 8.666).', 'enap', 52, 'Contexto (Lei 8.666, revogada)'),
 ],
}

# 10 mandamentos do Mestre (síntese das regras acima, cada um aponta para o tema)
MANDAMENTOS = [
    ('1. Impugne dentro de 3 dias úteis', 'edital'), ('2. Kit de habilitação pronto antes da sessão', 'habilit'),
    ('3. Planilha de exequibilidade pronta: o ônus é seu', 'exequib'), ('4. 75% (e 50%) é presunção relativa: exija diligência', 'exequib'),
    ('5. ME/EPP: empate ficto de 5% no pregão', 'desempate'), ('6. Lance intermediário guarda a 2ª posição', 'proposta'),
    ('7. Documento esquecido entra na diligência (Ac. 1211/2021)', 'habilit'), ('8. Intenção de recurso na hora; razões em 3 dias úteis', 'recurso'),
    ('9. Entregue no prazo: atraso vira multa e impedimento', 'sancao'), ('10. Ata bem cumprida rende carona e desempate', 'srp'),
]

# seção do manual do TCU -> tema (para a jurisprudência)
SECAO_TEMA = [('3.4', 'proposta'), ('3.5', 'proposta'), ('3.6', 'proposta'), ('4.3.9', 'preco'), ('4.5', 'edital'),
              ('5.1', 'edital'), ('5.2', 'proposta'), ('5.3', 'proposta'), ('5.4.2', 'desempate'), ('5.4.3', 'desempate'),
              ('5.4', 'exequib'), ('5.5', 'habilit'), ('5.6', 'recurso'), ('5.7', 'recurso'), ('5.8', 'sancao'),
              ('5.9.4', 'srp'), ('5.9', 'habilit'), ('5.10', 'direta'), ('5.11', 'contrato'), ('6.1.7', 'pagamento'),
              ('6.1.8', 'sancao'), ('6.1', 'contrato'), ('6.2', 'pagamento'), ('6.3', 'contrato'), ('6.4', 'contrato')]
