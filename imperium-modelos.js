/* IMPERIUM · modelos de documento no LAYOUT QUE DÁ CERTO (20/12/2026) · GENÉRICO: serve qualquer edital/empresa.
   Dados variáveis chegam em ctx.perfil (empresa) e ctx.edital (processo em trabalho); o PE 071/2026 (GM) é só a semente de exemplo.
   Base: PROPOSTA COMERCIAL GM REMANSO (Word, 8 págs.) e Exequibilidade_GM_Estumano_Remanso (4 págs.), PE 071/2026.
   window.IMP_MODELOS.proposta(ctx) / .exequibilidade(ctx) devolvem o HTML A4 pronto para "Salvar em PDF".
   Especificações = texto integral do Termo de Referência do edital (Anexo I, págs. 28–32). */
(() => {
  const LOGO = "data:image/jpeg;base64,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";
  const SPECS = {"mochila-rodas": "MOCHILA ESCOLAR COM RODAS: Mochila para uso escolar, contendo: 2 compartimentos, alças de costa, alça de mão e carrinho, de uso confortável e bom espaço interno para adequação de materiais como livros, cadernos, e utensílios escolares seguindo os parâmetros mínimos a seguir: Mochila escolar confortável para uso costal ou com carrinho medindo 400mm de altura, 290mm de largura e 135mm de profundidade em formato oval. Confeccionada com Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento, possuindo quatro compartimentos: bolso frontal inferior, bolso frontal superior, bolso intermediário e bolso principal, além, de dois bolsos laterais para acomodação de garrafa squeeze. Compartimento principal medindo 400mm de altura, 290mm de largura, 140mm de profundidade com fundo em material de composição 100% poliéster, gramatura mínima de 50gr/m²na cor Pantone Cool Gray 11C e fechamento por zíper n.08 medindo 56 cm (medidas acabadas) e cursor de metal; Compartimento secundário medindo 360mm de altura, 260mm de largura e 35mm de profundidade com fundo em material de composição 100% poliéster, gramatura mínima de 50gr/m²na cor Pantone Cool Gray 11C e fechamento por zíper n.08 medindo 49 cm (medidas acabadas) e cursor de metal; Bolso frontal inferior medindo 220mm de altura, 210mm de largura e 30mm de profundidade com fechamento por zíper n.08 medindo 45 cm (medidas acabadas) e cursor de metal; Bolso frontal superior medindo 340mm de altura, 240mm de largura e 30mm de profundidade com fechamento por zíper n.08 medindo 30 cm (medidas acabadas) e cursor de metal. Alças de ombros almofadas, em formato de “S”, medindo 390 mm de comprimento por 55 mm de largura, confeccionadas na parte externa por Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento e por tela spacer malha dupla 100% poliéster gramatura mínima de 150 gr/m²², com alta resistência ao desfiamento, possui efeito \"furadinho\", em formato de rede na cor Pantone 137C, permitindo a circulação de ar entre as camadas, entre elas, dublado com preenchimento interno em manta de polietileno expandido 8mm com costura reforçada nas extremidades e presas na parte superior da mochila. Cada alça contém um regulador tipo castelinho plástico reforçado tamanho 45mm x 35mm com trava para que seja feito o ajuste de acordo com a necessidade, esse ajuste será feito com alça 100% polipropileno 25mm de largura e 450mm de comprimento cada uma que fica presa em suporte triangular na base da mochila. Fole lateral da mochila em Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento, com 2 bolsos laterais em spacer malha dupla 100% poliéster gramatura 150 gr/m²², com alta resistência ao desfiamento, possui efeito \"furadinho\", em formato de rede Pantone 137C, permitindo a circulação de ar entre as camadas na cor Pantone Cool Gray 4C com dimensões 170mm de altura e 130mm de largura com fechamento superior em elástico de 20mm de largura costurado dobrado com 10mm de cada lado, na junção do fole lateral e a base da mochila para suporte e acomodação de squeeze e objetos. Costas e fundo: Constituído em Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento. Na parte interna da mochila, constituído por tecido plano de composição 100% poliéster, gramatura mínima de 50gr/m²na cor Pantone Cool Gray 11C, dublado com preenchimento interno em manta de polietileno expandido 8mm formando uma peça única. Carrinho escolar retrátil com 400mm de altura (área útil) para alojamento da mochila, medindo 24 x 14,5 cm na base, com haste e rebites em alumínio para evitar corrosão pela maresia; base, alça e outras partes injetadas em polipropileno com cantos arredondados. Fixação do carrinho escolar na base e parte superior da mochila. Sobre ele, deverá ser costurado protetor costal de 220mm de altura por 290mm de largura para uso da mochila constituído externamente por tela spacer malha dupla 100% poliéster gramatura 150 gr/m²², com alta resistência ao desfiamento, possui efeito \"furadinho\", em formato de rede, permitindo a circulação de ar entre as camadas e internamente tecido plano de composição 100% poliéster, gramatura mínima de 50gr/m²na cor Pantone Cool Gray 11C, dublado com preenchimento interno em manta de polietileno expandido 4mm formando uma peça única. Alça de mão sobreposta ao fole principal superior, centralizada, medindo 16cm de comprimento em fita 100% polipropileno de 25mm na cor Pantone Cool Gray 4C com pontilhado nas extremidades com reforço em “X”. Costuras: a mochila deverá ser costurada com fio 60, 100% poliamida nas cores do tecido. Tolerância de variação nas medidas de, até, 2,0cm. A personalização da mochila será através de gravação em alta resolução de layout fornecido pelo município no bolso frontal, arte para personalização disponibilizada pelo município em anexo; Para garantir maior segurança na contratação e isonomia entre os licitantes, será exigida da licitante provisoriamente classificada em primeiro lugar a apresentação de amostras físicas acompanhadas dos respectivos laudos de ensaios laboratoriais, observadas as especificações e condições estabelecidas neste Termo de Referência. LAUDO: Tecido principal poliéster 1200; 1.1 - Gramatura mínima, 600 g/m² (ABNT NBR 10591:2008); 1.2 - Espessura mínima, 0,70mm (ABNT NBR 13371:2005); 1.3 - Resistência ao rasgo mínimo para trama e urdume, O tecido foi submetido ao pêndulo de 6400g e não rasgou (Elmendorf - ASTM D 1424:2019). 2 - Tecido Spacer (telinha); 2.1 - Gramatura mínima, 170 g/m² (ABNT NBR 13371:2005); 2.2 - Espessura mínima, 2,00 mm (ABNT NBR 13371:2005); Resistência ao estouro mínimo, pressão média 1.000 (mil) kPa (ABNT NBR 13384:1995). 3 - Tecido Forro; 3.1 - Gramatura mínima, 50 g/m² (ABNT NBR 10591:2008); 3.2 - Espessura mínima, 0,13mm (ABNT NBR13371:2005); 3.3 - Resistência ao rasgo mínimo para trama e urdume, 3000 g (Elmendorf - ASTM D 1424:2019).", "mochila-escolar": "MOCHILA ESCOLAR: Mochila para uso escolar, contendo: 4 compartimentos, alças de costa, alça de mão e carrinho, de uso confortável e bom espaço interno para adequação de materiais como livros, cadernos, e utensílios escolares seguindo os parâmetros mínimos a seguir: Mochila escolar confortável para uso costal medindo 460mm de altura, 300mm de largura e 140mm de profundidade em formato oval. Confeccionada com Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento, possuindo quatro compartimentos: bolso frontal inferior, bolso frontal superior, bolso intermediário e bolso principal, além, de dois bolsos laterais para acomodação de garrafa squeeze. Compartimento principal medindo 460mm de altura, 290mm de largura, 140mm de profundidade com fundo em material de composição 100% poliéster, gramatura mínima de 50gr/m²na cor Pantone Cool Gray 11C e fechamento por zíper n.08 medindo 62 cm (medidas acabadas) e cursor de metal; Compartimento secundário medindo 420mm de altura, 280mm de largura e 40mm de profundidade com fundo em material de composição 100% poliéster, gramatura mínima de 50gr/m²na cor Pantone Cool Gray 11C e fechamento por zíper n.08 medindo 54 cm (medidas acabadas) e cursor de metal; Bolso frontal inferior medindo 250mm de altura, 240mm de largura e 35mm de profundidade com fechamento por zíper n.08 medindo 49 cm (medidas acabadas) e cursor de metal; Bolso frontal superior medindo 370mm de altura, 280mm de largura e 35mm de profundidade com fechamento por zíper n.08 medindo 30 cm (medidas acabadas) e cursor de metal. Alças de ombros almofadas, em formato de “S”, medindo 420 mm de comprimento por 70 mm de largura, confeccionadas na parte externa por Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento e por tela spacer malha dupla 100% poliéster gramatura 150 gr/m², com alta resistência ao desfiamento, possui efeito \"furadinho\", em formato de rede na cor Pantone 137C, permitindo a circulação de ar entre as camadas, entre elas, dublado com preenchimento interno em manta de polietileno expandido 8mm com costura reforçada nas extremidades e presas na parte superior da mochila. Cada alça contém um regulador tipo castelinho plástico reforçado tamanho 45mm x 35mm com trava para que seja feito o ajuste de acordo com a necessidade, esse ajuste será feito com alça 100% polipropileno 25mm de largura e 550mm de comprimento cada uma que fica presa em suporte triangular na base da mochila. Fole lateral da mochila em Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento, com 2 bolsos laterais em spacer malha dupla 100% poliéster gramatura 150 gr/m², com alta resistência ao desfiamento, possui efeito \"furadinho\", em formato de rede, permitindo a circulação de ar entre as camadas na cor Pantone 137C com dimensões 190mm de altura e 140mm de largura com fechamento superior em elástico de 20mm de largura costurado dobrado com 10mm de cada lado, na junção do fole lateral e a base da mochila para suporte e acomodação de squeeze e objetos. Costas e fundo: Constituído em Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento. Na parte interna da mochila, constituído por tecido plano de composição 100% poliéster, gramatura mínima de 50gr/m²na cor Pantone Cool Gray 11C, dublado com preenchimento interno em manta de polietileno expandido 8mm formando uma peça única. Alça de mão sobreposta ao fole principal superior, centralizada, medindo 16cm de comprimento constituída externamente por Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento e internamente por tela spacer malha dupla 100% poliéster gramatura 150 gr/m², com alta resistência ao desfiamento, possui efeito \"furadinho\", em formato de rede, permitindo a circulação de ar entre as camadas e internamente tecido plano de composição 100% poliéster, gramatura mínima de 50gr/m²na cor Pantone 137C, dublado com preenchimento interno em manta de polietileno expandido 4mm formando uma peça única com pontilhado nas extremidades com reforço em “X”. Costuras: a mochila deverá ser costurada com fio 60, 100% poliamida nas cores do tecido. Tolerância de variação nas medidas de, até, 2,0cm. A personalização da mochila será através de gravação em alta resolução de layout fornecido pelo município no bolso frontal, arte para personalização disponibilizada pelo município em anexo; Para garantir maior segurança na contratação e isonomia entre os licitantes, será exigida da licitante provisoriamente classificada em primeiro lugar a apresentação de amostras físicas acompanhadas dos respectivos laudos de ensaios laboratoriais, observadas as especificações e condições estabelecidas neste Termo de Referência. LAUDO: Tecido principal poliéster 1200; 1.1 - Gramatura mínima, 600 g/m² (ABNT NBR 10591:2008); 1.2 - Espessura mínima, 0,70mm (ABNT NBR 13371:2005); 1.3 - Resistência ao rasgo mínimo para trama e urdume, O tecido foi submetido ao pêndulo de 6400g e não rasgou (Elmendorf - ASTM D 1424:2019). 2 - Tecido Spacer (telinha); 2.1 - Gramatura mínima, 170 g/m² (ABNT NBR 13371:2005); 2.2 - Espessura mínima, 2,00 mm (ABNT NBR 13371:2005); Resistência ao estouro mínimo, pressão média 1.000 (mil) kPa (ABNT NBR 13384:1995). 3 - Tecido Forro; 3.1 - Gramatura mínima, 50 g/m² (ABNT NBR 10591:2008); 3.2 - Espessura mínima, 0,13mm (ABNT NBR13371:2005); 3.3 - Resistência ao rasgo mínimo para trama e urdume, 3000 g (Elmendorf - ASTM D 1424:2019).", "estojo": "ESTOJO COM ZÍPER PERSONALIZADO: Estojo confeccionado em Tecido 100% Poliéster 1200 Pantone 17-5102 TPG, gramatura mínima de 600 gr/m², seguindo normas ABNT NBR 10591:2008, com suporte em resina 100% PVC (Policloreto de Vinila) que impede a passagem de água e promove boa resistência ao rasgo e esgarçamento. As medidas do estojo são aproximadamente 7,5cm de altura, 21cm de comprimento e 7,5cm de largura. Fechamento do estojo com zíper nº 06 na cor do tecido. Na parte frontal será estampado layout fornecido pelo município. A tolerância de variação nas medidas será de até 2,0cm, arte para personalização disponibilizada pelo município em anexo; Para garantir maior segurança na contratação e isonomia entre os licitantes, será exigida da licitante provisoriamente classificada em primeiro lugar a apresentação de amostras físicas acompanhadas dos respectivos laudos de ensaios laboratoriais, observadas as especificações e condições estabelecidas neste Termo de Referência. LAUDO: Tecido principal poliéster 1200; 1.1 - Gramatura mínima, 600 g/m² (ABNT NBR 10591:2008); 1.2 - Espessura mínima, 0,70mm (ABNT NBR 13371:2005); 1.3 - Resistência ao rasgo mínimo para trama e urdume, O tecido foi submetido ao pêndulo de 6400g e não rasgou (Elmendorf - ASTM D 1424:2019).", "caderno-desenho": "CADERNO DE DESENHO ESPIRAL: Caderno de desenho espiralado com espiral fio grosso, com 80 folhas de papel offset 75 gr/m2 lisas, medindo 29,5 cm de comprimento por 20,0 cm de altura fechado e 59,0 cm de comprimento por 20,0 cm de altura aberto. Capa e contracapa em papel duplex 250gr com impressão 4 cores (CMYK), arte para personalização disponibilizada pelo município em anexo;", "caderno-200": "CADERNO ESPIRAL UNIVERSITÁRIO CAPA DURA – 10 MATÉRIAS - 200 folhas úteis (não sendo contadas das divisórias), 10 matérias, pautado frente e verso com capa e contracapa. Mínimo de 27 pautas por página, com cabeçalho e rodapé ou pauta contínua. Linhas coincidentes em ambas as faces. Especificações: dimensões mínimas: 200mm de comprimento x 275mm de largura; miolo: papel offset, branco gramatura mínima de 56g/m2; capa e contracapa duras: papelão gramatura mínima 750g/m2 revestido em papel couchê gramatura mínima 115g/m2 com guarda em offset com gramatura mínima de 100g/m2; impressão da capa e contracapa: 4x0 cores, com arte conforme especificações dadas pela secretaria de educação do município; divisórias: offset gramatura mínima de 63g/m2, a cada 20 folhas impressas uma divisória; espiral: arame revestido em nylon preto 1,20mm sendo que o acabamento dado nas extremidades das espirais metálicas deve formar travas (conhecido como sistema coil lock) que impossibilitem a formação de pontas agudas; na quarta face da capa deverão constar as informações abaixo relacionadas; caderno universitário 10 matérias - 200 folhas; formato: 20cm x 27,5cm; NBR: 15733; CNPJ do fabricante, arte para personalização disponibilizada pelo município;", "caderno-240": "CADERNO ESPIRAL UNIVERSITÁRIO CAPA DURA - 12 MATÉRIAS - 240 folhas úteis (não sendo contadas das divisórias), 12 matérias, pautado frente e verso com capa e contracapa. Mínimo de 27 pautas por página, com cabeçalho e rodapé ou pauta contínua. Linhas coincidentes em ambas as faces. Especificações: dimensões mínimas: 200mm de comprimento x 275mm de largura; miolo: papel offset, branco gramatura mínima de 56g/m2; capa e contracapa duras: papelão gramatura mínima 750g/m2 revestido em papel couchê gramatura mínima 115g/m2 com guarda em offset com gramatura mínima de 120g/m2; impressão da capa e contracapa: 4x0 cores, com arte conforme especificações dadas pela secretaria de educação do município; divisórias: offset gramatura mínima de 63g/m2, a cada 20 folhas impressas uma divisória; espiral: arame revestido em nylon preto 1,20mm sendo que o acabamento dado nas extremidades das espirais metálicas deve formar travas (conhecido como sistema coil lock) que impossibilitem a formação de pontas agudas; na quarta face da capa deverão constar as informações abaixo relacionadas; caderno universitário 12 matérias - 240 folhas; formato: 20cm x 27,5cm; NBR: 15733; CNPJ do fabricante, arte para personalização disponibilizada pelo município;", "brochurao": "CADERNO BROCHURÃO CAPA DURA COM 96 FLS PERSONALIZADO: caderno escolar costurado, tipo vertical, 96 folhas, pautado e margeado frente e verso no mínimo 31 pautas por página, com cabeçalho e rodapé ou pauta contínua. As linhas devem ser coincidentes em ambas as faces. Especificações: dimensões: 200mm de comprimento x 275mm de largura; miolo: papel off set branco, gramatura mínima de 56g/m2; capa e contracapa duras: papelão gramatura mínima 750g/m2 revestido em papel couchê gramatura mínima 115g/m2 com impressão 4 cores de layout fornecido pelo município, com guarda em offset com gramatura mínima de 120g/m2; acabamento da capa: plastificação ou verniz uv; na quarta face da capa do verso constar as informações abaixo relacionadas; 96 folhas caderno escolar costurado; formato 20cm x27,5cm; nbr15733; nome do fabricante; certificação fsc ou cerflor. Arte do caderno frente/verso, arte para personalização disponibilizada pelo município;", "agenda": "AGENDA ESCOLAR PERSONALIZADA: Agenda diária 21 x 15 cm, capa dura com revestimento em couchê 150gr com impressão 4 cores(CMYK) e laminação brilho. 200 páginas para anotação da rotina diária em papel offset 63gr, impressão monocromática em 4 cores(CMYK). 12 divisórias de meses em couchê 115gr com impressão colorida, intercaladas entre o miolo principal. Encadernação em espiral transparente de fio grosso. Elástico chato para fechamento. Personalização: Capa deverá ser impressa em 4 cores (CMYK), arte para personalização disponibilizada pelo município;"};

  // SEMENTE de exemplo: perfil da GM (proposta aprovada); grafia corrigida conforme a validação de layout
  const PERFIL_GM = { logo: LOGO,
    razao: 'G M ESTUMANO COMERCIO LTDA', razaoCurta: 'G M ESTUMANO LTDA.', cnpj: '41.452.284/0001-34', ie: '15.754.374-9',
    rua: 'Rua Avertano Rocha, nº 192', bairro: 'Campina', cidadeUf: 'Belém/PA', cep: '66.023-120', cidadeAssin: 'Belém',
    emailRodape: 'LICITACOESLE21@GMAIL.COM', email: 'licitacoesle2021@gmail.com', fones: '(91) 98027-3820 / (91) 98567-0302',
    rep: 'Glaucia Estumano de Almeida', repNac: 'Brasileira', repProf: 'Advogada', repRg: '0000000', repCpf: '123.456.789-09',
    repEnd: 'Rua Exemplo, 100, Centro, Belém/PA, CEP 66000-000', repFones: '(91) 98027-3820 / (91) 98061-3977',
    assinNome: 'Dra. GLAUCIA ESTUMANO', assinCargo: 'OAB/PA 00000 · SÓCIA PROPRIETÁRIA', assinCargoLongo: 'Sócia Proprietária – OAB/PA 00000',
    banco: 'CAIXA ECONÔMICA FEDERAL', agencia: '0000', conta: '000.000.000-0', operacao: '0000', regime: 'ME/EPP – LC nº 123/2006',
  };
  // campos de proponente que a proposta usa (formulário da empresa); vazio = sai em branco no documento
  const CAMPOS_PERFIL = [['razao','Razão social'],['razaoCurta','Nome curto (rodapé)'],['cnpj','CNPJ'],['ie','Inscrição estadual'],['rua','Endereço (rua, nº)'],['bairro','Bairro'],['cidadeUf','Cidade/UF'],['cep','CEP'],['cidadeAssin','Cidade da assinatura'],['email','E-mail'],['emailRodape','E-mail do rodapé'],['fones','Telefones'],['rep','Representante legal'],['repNac','Nacionalidade'],['repProf','Profissão'],['repRg','RG'],['repCpf','CPF'],['repEnd','Endereço do representante'],['repFones','Telefones do representante'],['assinNome','Nome na assinatura'],['assinCargo','Cargo na assinatura'],['assinCargoLongo','Cargo (exequibilidade)'],['banco','Banco'],['agencia','Agência'],['conta','Conta corrente'],['operacao','Operação'],['regime','Enquadramento (ex.: ME/EPP – LC nº 123/2006)']];
  const PERFIL_VAZIO = Object.fromEntries(CAMPOS_PERFIL.map(([k]) => [k, '']));
  // SEMENTE de exemplo: dados do PE 071/2026 que vão no cabeçalho/preâmbulo
  const EDITAL_071 = {
    destinatario: 'PREFEITURA DE REMANSO – FUNDO MUNICIPAL DE EDUCAÇÃO', comissao: 'COMISSÃO DE CONTRATAÇÃO',
    orgaoLongo: 'Prefeitura Municipal de Remanso – Fundo Municipal de Educação / Comissão de Contratação', municipio: 'Remanso/BA',
    objeto: 'REGISTRO DE PREÇOS PARA A CONTRATAÇÃO DE EMPRESA PARA A CONFECÇÃO DE MOCHILAS, ESTOJOS, CADERNOS E AGENDAS ESCOLARES, DESTINADOS À DISTRIBUIÇÃO GRATUITA AOS ALUNOS DA REDE PÚBLICA MUNICIPAL DE ENSINO DE REMANSO, COM VISTAS A GARANTIR CONDIÇÕES ADEQUADAS DE ORGANIZAÇÃO DOS MATERIAIS INDIVIDUAIS E A PROMOÇÃO DA PERMANÊNCIA E ASSIDUIDADE ESCOLAR.',
    objetoCurto: 'Registro de Preços para confecção de mochilas, estojos, cadernos e agendas escolares',
    insumos: 'Poliéster 1200 com resina PVC, tela spacer, forro, zíperes e aviamentos',
    conformidade: 'gramatura mínima de 600 g/m² para o Poliéster 1200 conforme ABNT NBR 10591:2008, espessura de 0,70 mm, resistência ao rasgo Elmendorf 6400g, além das especificações do spacer e forro',
    gatilhoPct: 75, normaInexeq: 'Decreto Municipal nº 2970/2023 (item 10.3.1) · Lei nº 14.133/2021, art. 59',
  };

  // produto de cada item (lotes 01/02 = têxteis; 03/04 = papelaria)
  const PRODUTO = it => (['01', '02'].includes(it.lote) ? { '01': 'mochila-rodas', '02': 'mochila-escolar', '03': 'estojo' }
    : { '01': 'caderno-desenho', '02': 'caderno-200', '03': 'caderno-240', '04': 'brochurao', '05': 'agenda' })[it.item];
  const TEXTIL = it => ['01', '02'].includes(it.lote);

  // composição de custos do modelo GM (valores REAIS do PDF de exequibilidade, Lote 02). Tributos ficam de fora: % sobre o preço.
  const MP_MOCHILA = 'Tecido 100% Poliéster 1200 (600 g/m², resina PVC), tela spacer malha dupla, forro 100% poliéster (50 g/m²) e mantas de polietileno expandido (8mm e 4mm)';
  const AV_MOCHILA = 'Zíper nº 08 com cursores de metal, alças/fitas 100% PP 25mm, reguladores castelinho, suporte triangular, elástico 20mm e fio 60 100% poliamida';
  const COMPOSICAO = {
    'mochila-rodas': [
      { g: 'Matéria-Prima Principal', d: MP_MOCHILA, v: 24.50 },
      { g: 'Carrinho e Fixação', d: 'Carrinho retrátil 400mm (base 24x14,5cm), haste e rebites em alumínio, partes injetadas em polipropileno', v: 18.50 },
      { g: 'Aviamentos e Acabamentos', d: AV_MOCHILA, v: 6.50 },
      { g: 'Personalização', d: 'Gravação em alta resolução no bolso frontal conforme arte do município', v: 2.50 },
      { g: 'Mão de Obra Direta', d: 'Corte, costura reforçada, rebitagem do carrinho, acabamento e controle de qualidade (com encargos)', v: 8.50 },
      { g: 'Embalagem', d: 'Embalagem individual plástica e acondicionamento coletivo em caixas', v: 1.00 },
      { g: 'Custos Indiretos / Operac.', d: 'Energia, manutenção de maquinário, depreciação e despesas administrativas rateadas', v: 2.20 },
      { g: 'Frete e Seguro', d: 'Transporte e seguro até a entrega no Município de Remanso/BA (rateio de carga)', v: 4.50 }],
    'mochila-escolar': [
      { g: 'Matéria-Prima Principal', d: MP_MOCHILA, v: 22.20 },
      { g: 'Aviamentos e Acabamentos', d: AV_MOCHILA, v: 6.00 },
      { g: 'Personalização', d: 'Gravação em alta resolução no bolso frontal conforme arte do município', v: 2.20 },
      { g: 'Mão de Obra Direta', d: 'Corte, costura reforçada, montagem, acabamento e controle de qualidade (com encargos)', v: 6.50 },
      { g: 'Embalagem', d: 'Embalagem individual plástica e acondicionamento coletivo', v: 0.80 },
      { g: 'Custos Indiretos / Operac.', d: 'Energia, manutenção, depreciação e despesas administrativas rateadas', v: 1.50 },
      { g: 'Frete e Seguro', d: 'Transporte e seguro até a entrega no Município de Remanso/BA (rateio de carga)', v: 2.80 }],
    'estojo': [
      { g: 'Matéria-Prima Principal', d: 'Tecido 100% Poliéster 1200 (600 g/m², resina PVC) para medidas 7,5 x 21 x 7,5 cm', v: 4.40 },
      { g: 'Aviamentos e Acabamentos', d: 'Zíper nº 06 na cor do tecido com cursor e fio 60 poliamida', v: 1.20 },
      { g: 'Personalização', d: 'Estampa frontal conforme layout fornecido pelo município', v: 0.85 },
      { g: 'Mão de Obra Direta', d: 'Corte, costura, montagem e acabamento (com encargos)', v: 1.55 },
      { g: 'Embalagem', d: 'Acondicionamento em lotes/caixas para transporte', v: 0.25 },
      { g: 'Custos Indiretos / Operac.', d: 'Energia, manutenção, depreciação e despesas administrativas rateadas', v: 0.35 },
      { g: 'Frete e Seguro', d: 'Transporte e seguro até a entrega no Município de Remanso/BA (rateio de volume)', v: 0.55 }],
  };
  // papelaria: o modelo GM não tem; mesma estrutura de grupos, valores A PREENCHER (só a matéria-prima nasce com o custo estimado)
  const PAPELARIA = (custo, it) => [
    { g: 'Matéria-Prima Principal', d: 'Papel offset/couchê, papelão da capa e insumos conforme o Termo de Referência', v: +custo || 0 },
    { g: 'Impressão / Personalização', d: 'Impressão 4 cores (CMYK) da arte fornecida pelo município', v: 0 },
    { g: 'Encadernação e Acabamento', d: it.item === '04' ? 'Costura, plastificação ou verniz UV' : 'Espiral/coil lock, elástico, laminação e acabamento', v: 0 },
    { g: 'Mão de Obra Direta', d: 'Produção, montagem e controle de qualidade (com encargos)', v: 0 },
    { g: 'Embalagem', d: 'Acondicionamento em lotes/caixas para transporte', v: 0 },
    { g: 'Custos Indiretos / Operac.', d: 'Energia, manutenção, depreciação e despesas administrativas rateadas', v: 0 },
    { g: 'Frete e Seguro', d: 'Transporte e seguro até a entrega no Município de Remanso/BA', v: 0 }];
  const GENERICA = custo => [
    { g: 'Matéria-Prima / Produto', d: 'Insumos ou produto acabado conforme o Termo de Referência', v: +custo || 0 },
    { g: 'Personalização / Serviços', d: 'Personalização, montagem ou serviços agregados exigidos no edital', v: 0 },
    { g: 'Mão de Obra Direta', d: 'Produção, separação e controle de qualidade (com encargos)', v: 0 },
    { g: 'Embalagem', d: 'Embalagem e acondicionamento para transporte', v: 0 },
    { g: 'Custos Indiretos / Operac.', d: 'Energia, manutenção, depreciação e despesas administrativas rateadas', v: 0 },
    { g: 'Frete e Seguro', d: 'Transporte e seguro até o local de entrega', v: 0 }];
  const composicaoPadrao = it => (it.composicao && it.composicao.length ? it.composicao : GENERICA(it.custoUnit)).map(x => ({ ...x }));
  // semente do exemplo PE 071: especificação integral do TR + composição real da GM
  function semearPE071(itens) {
    itens.forEach(it => {
      const k = PRODUTO(it), sp = SPECS[k];
      if (sp && (!it.spec || it.spec.length < 400)) it.spec = sp.replace(/^[^:]{0,90}:\s*/, '').replace(/^CADERNO ESPIRAL UNIVERSITÁRIO CAPA DURA [–-] \d+ MATÉRIAS - /, '');
      if (!it.composicao || !it.composicao.length) it.composicao = COMPOSICAO[k] ? COMPOSICAO[k].map(x => ({ ...x })) : PAPELARIA(it.custoUnit, it);
    });
    return itens;
  }

  // ── utilidades ──
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const r2 = v => Math.round((+v || 0) * 100) / 100;
  const num = v => (+v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const brl = v => 'R$ ' + num(v);
  const pct = v => num(Math.round((+v || 0) * 100 + 1e-6) / 100) + '%';
  const inteiro = v => (+v || 0).toLocaleString('pt-BR');
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  function extenso(valor) {   // R$ por extenso: "cento e trinta e dois mil, novecentos e noventa e nove reais e oitenta e oito centavos"
    const U = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
    const D = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
    const C = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
    const ate999 = n => {
      if (n === 0) return ''; if (n === 100) return 'cem';
      const c = Math.floor(n / 100), r = n % 100, p = [];
      if (c) p.push(C[c]);
      if (r) p.push(r < 20 ? U[r] : D[Math.floor(r / 10)] + (r % 10 ? ' e ' + U[r % 10] : ''));
      return p.join(' e ');
    };
    const grupos = [['', ''], ['mil', 'mil'], ['milhão', 'milhões'], ['bilhão', 'bilhões']];
    const porExtenso = n => {
      if (n === 0) return 'zero';
      const partes = []; let i = 0, resto = n;
      while (resto > 0) { const g = resto % 1000; if (g) partes.unshift({ g, i }); resto = Math.floor(resto / 1000); i++; }
      return partes.map((p, k) => {
        const txt = p.i === 1 && p.g === 1 ? 'mil' : ate999(p.g) + (p.i ? ' ' + grupos[p.i][p.g === 1 ? 0 : 1] : '');
        const ult = k === partes.length - 1;
        const sep = k === 0 ? '' : (ult && (p.g < 100 || p.g % 100 === 0) ? ' e ' : ', ');
        return sep + txt;
      }).join('');
    };
    const cent = Math.round((+valor || 0) * 100), reais = Math.floor(cent / 100), cts = cent % 100;
    let s = '';
    if (reais) s += porExtenso(reais) + (reais === 1 ? ' real' : (reais % 1000000 === 0 ? ' de reais' : ' reais'));
    if (cts) s += (reais ? ' e ' : '') + porExtenso(cts) + (cts === 1 ? ' centavo' : ' centavos');
    return s || 'zero reais';
  }
  const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // contas do item (mesmas regras do modelo: tributos = % sobre o preço, arredondado ao centavo)
  function contas(it, aliq) {
    const preco = r2(it.valorPropUnit ?? it.valorEstimadoUnit), comp = composicaoPadrao(it);
    // custo digitado na aba Exequibilidade manda: a diferença para o modelo entra na Matéria-Prima, tela e documento batem
    if (it.custoUnit != null && comp.length) { const dif = r2(+it.custoUnit - comp.reduce((a, x) => a + (+x.v || 0), 0)); if (dif) comp[0] = { ...comp[0], v: r2(comp[0].v + dif) }; }
    const custoSemTrib = r2(comp.reduce((a, x) => a + (+x.v || 0), 0)), trib = r2(preco * aliq / 100);
    const custo = r2(custoSemTrib + trib), lucro = r2(preco - custo), qtd = +it.qtd || 0;
    return { preco, comp, custoSemTrib, trib, custo, lucro, qtd, receita: r2(preco * qtd), custoTotal: r2(custo * qtd), lucroTotal: r2(lucro * qtd), margem: preco ? lucro / preco * 100 : 0 };
  }
  const nomeLimpo = it => String(it.nome || '').replace(/\s*\(Cota ME\/EPP\)\s*/i, '').trim();
  const specTR = it => esc(it.spec || '');
  const dataHoje = (maiusc) => { const d = new Date(); return `${d.getDate()} de ${maiusc ? MESES[d.getMonth()].toUpperCase() : MESES[d.getMonth()]} de ${d.getFullYear()}`; };

  const BARRA = `<div class="barra no-print"><span>Pré-visualização · confira e clique em</span><button onclick="window.print()">🖨 Salvar em PDF / Imprimir</button><small>No diálogo: Destino = "Salvar como PDF", Margens = Padrão, marque "Gráficos de plano de fundo".</small></div>`;
  const CSS_BARRA = `.barra{position:sticky;top:0;z-index:9;display:flex;gap:12px;align-items:center;flex-wrap:wrap;background:#0f172a;color:#e2e8f0;padding:10px 16px;font:13px Arial,sans-serif}.barra button{background:#22c55e;color:#04210f;border:0;border-radius:6px;padding:8px 14px;font-weight:700;cursor:pointer}.barra small{opacity:.7}@media print{.no-print{display:none!important}}`;

  // ═════════════ PROPOSTA COMERCIAL (layout GM) ═════════════
  function proposta(ctx) {
    const P = { ...PERFIL_VAZIO, ...(ctx.perfil || {}) }, E = ctx.edital || {};
    P.razaoCurta = P.razaoCurta || P.razao; P.emailRodape = P.emailRodape || String(P.email).toUpperCase(); P.assinNome = P.assinNome || P.rep;
    const itens = ctx.itens, total = r2(itens.reduce((a, it) => a + r2(it.valorPropUnit ?? it.valorEstimadoUnit) * (+it.qtd || 0), 0));
    const prazo = +ctx.prazoEntregaDias || 25, validade = +ctx.validadeDias || 60;
    const rodape = `${esc(P.razaoCurta)} ${esc(P.rua.toUpperCase())}, ${esc(P.bairro.toUpperCase())}-${esc(P.cidadeUf.toUpperCase().replace('/', '-'))}. CEP: ${esc(P.cep)}. CNPJ: ${esc(P.cnpj)}. INSC. ESTADUAL: ${esc(P.ie)}. E-MAIL: ${esc(P.emailRodape)}. FONE ${esc(P.fones)}`;
    const linhas = itens.map(it => {
      const vu = r2(it.valorPropUnit ?? it.valorEstimadoUnit), vt = r2(vu * (+it.qtd || 0));
      return `<tr class="it">
        <td class="cz">${esc(String(it.lote).replace(/^0+(?=\d)/, ''))}</td><td class="cz">${esc(String(it.item).replace(/^0+(?=\d)/, ''))}</td>
        <td class="esp"><span class="nm">${esc(nomeLimpo(it))}</span> ${specTR(it)}</td>
        <td class="az gr">${esc(it.modelo || 'PROPRIO')}</td><td class="az gr">${esc(it.marca || 'PROPRIA')}</td><td class="az gr">${it.qtd}</td>
        <td class="cz un">${esc((it.unidade || 'UNID').toUpperCase() === 'UND' ? 'UNID' : (it.unidade || 'UNID').toUpperCase())}</td>
        <td class="cz gr">R$<br>${num(vu)}</td><td class="vm gr">R$<br>${num(vt)}</td></tr>`;
    }).join('');
    const D = [
      `anexaremos a nota fiscal as certidões fiscais da empresa e recibo: recibo que terá validade após compensação bancária, cópia da ordem de compra a qual se refere e certidões de regularidade fiscal, bem como FGTS, CNDT e Certidão Negativa Conjunta da União.`,
      `ciência que a nota fiscal deverá constar: descrição do item conforme licitado, quantidade, preços unitários e totais, número da ordem de compra a qual se refere, número do processo licitatório e de empenho.`,
      `que enviaremos: todos os dados completos (nome completo, e-mail comercial, telefone, RG e CPF) do responsável em receber nossos e-mails, documentações, receber pedidos com as ordens de compras o qual terá contato direto com o Setor de Compras e o Fiscal da Prefeitura. E sempre que houver mudanças de pessoal responsável, nos enviar os dados completos do substituto.`,
      `que nos preços propostos encontram-se incluídos todos os tributos, encargos sociais e quaisquer outros ônus que porventura possam recair sobre o fornecimento do objeto, sendo de exclusiva responsabilidade da empresa, não lhe assistindo o direito de pleitear qualquer alteração dos mesmos, sob alegação de erro, omissão ou qualquer outro pretexto, e de total concordância com os termos deste Edital e seus Anexos;`,
      `que o fornecimento será conforme as ordens de fornecimento emitidas pela Contratante, no prazo de ${prazo} (${extenso(prazo).replace(/ reais?$/, '')}) dias corridos contados de cada ordem.`,
      `que nos preços cotados estão incluídas todas as despesas diretas e indiretas, frete, tributos, taxa de administração, encargos sociais, trabalhistas, transporte e seguro até o destino, lucro e demais encargos de qualquer natureza necessários ao cumprimento integral do objeto deste Edital e seus anexos, nada mais sendo válido pleitear a esse título;`,
      `que desde já nos comprometemos a cumprir o prazo de entrega rigorosamente em dia, sob pena de sofrer penalização desta Administração.`,
      `que autorizamos o governo municipal/estadual/federal a realizar investigações complementares que se fizerem necessárias.`,
      `que a empresa não utiliza mão-de-obra direta ou indireta de menores.`,
      `a fidelidade e veracidade dos documentos apresentados.`,
      `que concordamos com os termos do edital.`,
      `que cumprimos as exigências de reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social, previstas em lei e em outras normas específicas, nos termos do art. 63, inciso IV, da Lei nº 14.133/2021 e do art. 93 da Lei nº 8.213/1991, ou que possuímos menos de 100 (cem) empregados, não estando sujeitos à reserva.`,
      `que a proposta apresentada para essa licitação foi elaborada de maneira independente, de acordo com o que é estabelecido na Instrução Normativa nº 2 de 16 de setembro de 2009 da SLTI/MP.`,
      `que não possuímos em nosso quadro de pessoal servidor público do Poder Executivo e/ou Legislativo Municipal exercendo funções técnicas, comerciais, de gerência, administração ou tomada de decisão;`,
      `que a licitante se obriga a garantir que o objeto desta licitação será fornecido de acordo com as especificações definidas na proposta e no Termo de Referência, respeitando as condições estabelecidas no Edital e seus anexos.`,
      `que, caso nos seja adjudicado o objeto da presente licitação, nos comprometemos a receber a nota de empenho/ordem de compra no prazo determinado no Edital, indicando para esse fim a Sra. ${esc(P.rep)}, ${esc(P.repNac)}, ${esc(P.repProf)}, RG: ${esc(P.repRg)}, CPF: ${esc(P.repCpf)}, e-mail: ${esc(P.email)};`,
      `para os devidos fins legais, sem prejuízo das sanções e multas previstas neste ato convocatório, estarmos enquadrados como ME/EPP conforme a Lei Complementar nº 123/2006.`,
      `que a empresa não emprega menor de 18 (dezoito) anos para a realização de trabalhos noturnos, perigosos ou insalubres, bem como não utiliza, para qualquer trabalho, mão-de-obra de menores de 16 (dezesseis) anos, exceto na condição de aprendiz, a partir de 14 (quatorze) anos.`,
      `que garantimos o fornecimento dos bens dentro do prazo e condições estabelecidas neste Edital e seus Anexos, e que temos ciência de que o não cumprimento da manutenção de nossa proposta será punido na forma da lei.`,
      `que cumpriremos todos os prazos estabelecidos no Edital e seus Anexos. Validade da Proposta Comercial: o prazo de validade de nossa proposta de preços é de ${validade} (${extenso(validade).replace(/ reais?$/, '')}) dias, contados ${esc(E.validadeContagem || 'da data do julgamento das propostas')}.`,
    ];
    return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>PROPOSTA COMERCIAL · ${esc(P.razao)} · PE ${esc(ctx.numero)}${ctx.loteSel && ctx.loteSel !== 'TODOS' ? ' · Lote ' + esc(ctx.loteSel) : ''}</title>
<style>${CSS_BARRA}
@page{size:A4;margin:8mm 10mm 8mm}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
body{margin:0;background:#e5e7eb;font-family:'Times New Roman',Times,serif;color:#000}
.folha{width:210mm;margin:12px auto;background:#fff;padding:6mm 9mm;box-shadow:0 2px 12px rgba(0,0,0,.25)}
@media print{body{background:#fff}.folha{margin:0;padding:0;box-shadow:none;width:auto}}
table.pag{width:100%;border-collapse:collapse}
thead.cab td{text-align:center;padding:0 0 3mm}thead.cab img{height:21mm}.semlogo{font:bold 15pt Arial,sans-serif;color:#2e7d32;letter-spacing:1px;padding:5mm 0}
tfoot.rod td{padding-top:2mm;text-align:center;font:6.6pt 'Times New Roman',serif;color:#2e7d32;letter-spacing:.2px;border-top:1px solid #9ca3af}
.faixa{background:#4ea72e;color:#000;text-align:center;font:bold 9.5pt Arial,sans-serif;padding:1.5mm;border:1px solid #2e7d32;margin:2mm 0 3mm}
.dest{font:10.5pt Arial,sans-serif;margin:0 0 1mm}.dest b{font-family:'Times New Roman',serif}
.cabb{font:bold 9pt 'Trebuchet MS',Arial,sans-serif;margin:0 0 1mm}
.pre{font:italic 10pt 'Bookman Old Style','Book Antiqua',Georgia,serif;text-align:justify;line-height:1.35;margin:3mm 0}
.pre .obj{font-size:8.3pt;font-style:italic;text-transform:uppercase}
table.itens{width:100%;border-collapse:collapse;margin-top:3mm;font-family:Arial,sans-serif}
table.itens th{background:#00b0f0;font:bold 7.5pt Arial,sans-serif;border:1px solid #000;padding:3mm 1mm;text-align:center}
table.itens td{border:1px solid #000;padding:1mm;text-align:center;vertical-align:middle}
table.itens tr{page-break-inside:auto}
td.cz{background:#a6a6a6;font-size:8.5pt}td.az{background:#b7eefb}td.vm{background:#ff0000}
td.gr{font:bold italic 10pt Arial,sans-serif}td.un{font-size:8pt}
td.esp{background:#b7eefb;font:bold italic 7.6pt Arial,sans-serif;color:#3f3f3f;text-align:center;line-height:1.25;width:43%}
td.esp .nm{font-size:10pt;color:#3f3f3f}
tr.tot td{border:0;background:none}tr.tot td.vm{border:1px solid #000;background:#ff0000;font:bold italic 10pt Arial,sans-serif}
.total{font:11pt 'Times New Roman',serif;margin:10mm 0 4mm}.total b{font:bold italic 11pt Arial,sans-serif}
.dec{font:9.6pt 'Times New Roman',serif;line-height:1.4;text-align:justify}.dec p{margin:0 0 2.2mm}.dec b{font-weight:bold}
.fim{font:9.8pt 'Times New Roman',serif;line-height:1.45}.fim b{font-weight:bold}
.data{text-align:right;margin:4mm 0 8mm}
.assin{text-align:center;font:bold italic 9.5pt 'Times New Roman',serif;line-height:1.35;margin:10mm 0 4mm}
.assin small{font-size:8pt}.digital{height:30mm}
</style></head><body>${BARRA}<div class="folha"><table class="pag">
<thead class="cab"><tr><td>${P.logo ? `<img src="${P.logo}" alt="${esc(P.razao)}">` : `<div class="semlogo">${esc(P.razao)}</div>`}</td></tr></thead>
<tfoot class="rod"><tr><td>${rodape}</td></tr></tfoot>
<tbody><tr><td>
<div class="faixa">PROPOSTA COMERCIAL</div>
<p class="dest"><b>À</b> ${esc(E.destinatario)}</p>
<p class="cabb">${esc(E.comissao)}</p>
<p class="cabb">${esc(String(E.modalidade || 'PREGÃO ELETRÔNICO').toUpperCase())} Nº ${esc(ctx.numero)}</p>
<p class="cabb">(Processo Administrativo nº ${esc(ctx.processo)})</p>
<p class="pre">A <b>${esc(P.razao)}</b>, CNPJ: ${esc(P.cnpj)}, INSCRIÇÃO ESTADUAL Nº ${esc(P.ie)}, situada na ${esc(P.rua)}, Bairro: ${esc(P.bairro)}, ${esc(P.cidadeUf)}, CEP: ${esc(P.cep)}, neste ato representada pela Sra. ${esc(P.rep)}, ${esc(P.repNac)}, ${esc(P.repProf)}, RG: ${esc(P.repRg)}, CPF: ${esc(P.repCpf)}, encaminha a essa comissão de licitação nossa proposta referente à licitação em epígrafe, objetivando o fornecimento dos bens objeto do edital. Desta forma, apresentamos a presente proposta para o objeto licitado, em conformidade com o Edital mencionado, cujo objeto é <span class="obj">${esc(E.objeto)}</span></p>
<table class="itens"><thead><tr><th style="width:4%">LOTE</th><th style="width:4%">ITEM</th><th>ESPECIFICAÇÃO</th><th style="width:9%">MODELO</th><th style="width:9%">MARCA</th><th style="width:6%">QUANT</th><th style="width:5%">UNID</th><th style="width:8%">V. UNIT.</th><th style="width:11%">V. TOTAL</th></tr></thead>
<tbody>${linhas}<tr class="tot"><td colspan="8"></td><td class="vm">R$<br>${num(total)}</td></tr></tbody></table>
<p class="total">TOTAL: <b>R$ ${num(total)}</b> (${esc(Cap(extenso(total)))}.)</p>
<div class="dec">
<p>VALIDADE DA PROPOSTA: ${validade} DIAS</p>
<p>Declaramos que recebemos todas as informações necessárias, nos deixando cientes de todas as exigências contidas no <b>Processo Administrativo ${esc(ctx.processo)}</b> e, se vencedores do certame, cumpriremos as exigências abaixo descritas.</p>
${D.map((t, i) => `<p><b>${i + 1}- DECLARAMOS</b> ${t}</p>`).join('')}
</div>
<div class="fim">
<p>Finalizando, declaramos que estamos de pleno acordo com todas as condições estabelecidas no Edital e seus anexos.</p>
<p><b>Dados bancários: Banco: ${esc(P.banco)} · Agência: ${esc(P.agencia)} · Conta Corrente: ${esc(P.conta)} · Operação: ${esc(P.operacao)}<br>Nome: ${esc(P.razao)} · CNPJ: ${esc(P.cnpj)}</b></p>
<p><b>Dados completos do representante legal da empresa e responsável pela assinatura do contrato:</b> Nome: ${esc(P.rep)} · RG: ${esc(P.repRg)} · CPF: ${esc(P.repCpf)} · Endereço: ${esc(P.repEnd)} · Telefone: ${esc(P.repFones)} · E-mail: ${esc(P.email)}</p>
<p>Para os devidos fins.</p>
<p class="data">${esc(P.cidadeAssin)}, ${dataHoje(true)}.</p>
<div class="assin">${esc(P.razao)}<br>C.N.P.J: ${esc(P.cnpj)}<br>${esc(P.assinNome)}<br><small>${esc(P.assinCargo)}</small></div>
<div class="digital"></div>
</div>
</td></tr></tbody></table></div></body></html>`;
  }

  // ═════════════ EXEQUIBILIDADE (layout GM) ═════════════
  // 20/12: CSS do layout que dá certo (Exequibilidade), compartilhado com as peças do dossiê
  const CSS_GM = `@page{size:A4;margin:10mm 12mm}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
body{margin:0;background:#e5e7eb;color:#1f2937}
.folha{width:210mm;margin:12px auto;background:#fff;padding:9mm 12mm;box-shadow:0 2px 12px rgba(0,0,0,.25)}
@media print{body{background:#fff}.folha{margin:0;padding:0;box-shadow:none;width:auto}}
table.pag{width:100%;border-collapse:collapse}
tfoot.rod td{padding-top:3mm;text-align:center;font:bold 6.8pt Arial,sans-serif;color:#374151;border-top:1px solid #9ca3af;line-height:1.5}
tfoot.rod .pe{display:flex;justify-content:space-between;font-weight:normal;color:#6b7280;margin-top:1mm}
.topo{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #1e3a5f;padding-bottom:3mm;margin-bottom:5mm}
.mar{display:flex;gap:3mm;align-items:center}.gm{background:#1e3a5f;color:#fff;font:bold 13pt Georgia,serif;width:11mm;height:11mm;display:flex;align-items:center;justify-content:center}
.mar b{display:block;font:bold 13pt Arial,sans-serif;color:#1e3a5f;letter-spacing:.5px}.mar span{font:7pt Arial,sans-serif;letter-spacing:2px;color:#1e3a5f}
.dir{text-align:right;font:7.5pt Arial,sans-serif;color:#374151;line-height:1.5}
h1{text-align:center;font:bold 13.5pt Arial,sans-serif;color:#1e3a5f;margin:2mm 0;letter-spacing:.3px}
.sub1{font:bold 8.5pt Arial,sans-serif;color:#374151;margin:0 0 3mm}
.info{background:#f3f4f6;border:1px solid #e5e7eb;padding:3mm 4mm;font:8pt Arial,sans-serif;line-height:1.6;margin-bottom:4mm}.info b{color:#1e3a5f}
h2{font:bold 10.5pt Arial,sans-serif;color:#1e3a5f;border-bottom:1px solid #cbd5e1;padding-bottom:1mm;margin:5mm 0 2.5mm;text-transform:uppercase}
h3{font:bold 9pt Arial,sans-serif;color:#1e3a5f;margin:4mm 0 1mm}
p,li{font:8.8pt Georgia,'Times New Roman',serif;line-height:1.55;text-align:justify;margin:0 0 2mm}
ul{margin:0 0 2mm;padding-left:5mm}
.qt{font:8pt Arial,sans-serif}
table.cc,table.cons{width:100%;border-collapse:collapse;font:7.6pt Arial,sans-serif;margin-bottom:3mm}
table.cc th,table.cons th{background:#1e3a5f;color:#fff;text-align:left;padding:1.8mm 2mm;font-weight:bold}
table.cc td,table.cons td{border-bottom:1px solid #e5e7eb;padding:1.6mm 2mm;vertical-align:top}
.n{text-align:right!important;white-space:nowrap}
tr.sub td{background:#eef2f7;font-weight:bold}tr.fin td{background:#1e3a5f;color:#fff;font-weight:bold}
table.cons tr.t td{background:#1e3a5f;color:#fff;font-weight:bold}
.nota{font:italic 7pt Arial,sans-serif;color:#6b7280}
.alerta{border:2px solid #dc2626;background:#fef2f2;color:#991b1b;font:bold 8pt Arial,sans-serif;padding:3mm;margin:3mm 0}
.assin{text-align:center;margin-top:12mm;font:8.5pt Arial,sans-serif;line-height:1.5}.assin .l{width:70mm;border-top:1px solid #111;margin:0 auto 1.5mm}
.assin b{display:block}
`;

  function exequibilidade(ctx) {
    const P = { ...PERFIL_VAZIO, ...(ctx.perfil || {}) }, E = ctx.edital || {}, aliq = +ctx.aliqTributos || 6.5;
    P.razaoCurta = P.razaoCurta || P.razao; P.emailRodape = P.emailRodape || String(P.email).toUpperCase(); P.assinNome = P.assinNome || P.rep; P.assinCargoLongo = P.assinCargoLongo || P.assinCargo;
    const itens = ctx.itens, cs = itens.map(it => ({ it, c: contas(it, aliq) }));
    const tot = cs.reduce((a, { c }) => ({ q: a.q + c.qtd, rec: a.rec + c.receita, cus: a.cus + c.custoTotal, luc: a.luc + c.lucroTotal }), { q: 0, rec: 0, cus: 0, luc: 0 });
    const margemTot = tot.rec ? tot.luc / tot.rec * 100 : 0, prazo = +ctx.prazoEntregaDias || 25;
    const lotes = [...new Set(itens.map(i => i.lote))], rotLote = lotes.length === 1 ? `Lote ${lotes[0]}` : `Lotes ${lotes.join(', ')}`;
    const volume = cs.map(({ it, c }) => `${inteiro(c.qtd)} ${nomeLimpo(it).toLowerCase()}`).join(', ');
    const mp = E.insumos || 'matérias-primas, insumos e produtos acabados exigidos no Termo de Referência';
    const conformidade = E.conformidade || 'especificações técnicas, normas e laudos exigidos no Termo de Referência';
    const marcaPropria = itens.every(i => /PR[OÓ]PRI/i.test(i.marca || ''));
    const iniciais = String(P.razao).replace(/\b(LTDA|ME|EPP|EIRELI|S\/?A|COMERCIO|COMÉRCIO|E|DE|DA|DO)\b\.?/gi, ' ').trim().split(/\s+/).filter(Boolean);
    const sigla = iniciais.filter(w => w.length === 1).join('') || iniciais.slice(0, 2).map(w => w[0]).join('');
    const marcaNome = iniciais.find(w => w.length > 1) || P.razao;
    const uf = String(P.cidadeUf).split('/')[1] || '', UFN = { PA: 'Pará', BA: 'Bahia', SP: 'São Paulo', RJ: 'Rio de Janeiro', MG: 'Minas Gerais', PE: 'Pernambuco', CE: 'Ceará', MA: 'Maranhão', AM: 'Amazonas', GO: 'Goiás', DF: 'Distrito Federal', PR: 'Paraná', SC: 'Santa Catarina', RS: 'Rio Grande do Sul', ES: 'Espírito Santo', PB: 'Paraíba', RN: 'Rio Grande do Norte', AL: 'Alagoas', SE: 'Sergipe', PI: 'Piauí', TO: 'Tocantins', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', RO: 'Rondônia', AC: 'Acre', AP: 'Amapá', RR: 'Roraima' };
    const tabelaItem = ({ it, c }, i) => `
<h3>3.${i + 1}. Item ${+it.item} – ${esc(nomeLimpo(it))} (Modelo/Marca ${esc(it.marca && it.marca !== 'PRÓPRIA' ? it.marca : 'Própria')})</h3>
<p class="qt"><b>Quantidade:</b> ${inteiro(c.qtd)} unidades &nbsp;|&nbsp; <b>Preço Unitário Ofertado:</b> ${brl(c.preco)} &nbsp;|&nbsp; <b>Valor Total:</b> ${brl(c.receita)}</p>
<table class="cc"><thead><tr><th style="width:24%">Grupo de Custo / Despesa</th><th>Descrição Detalhada dos Componentes</th><th class="n" style="width:11%">Unit. (R$)</th><th class="n" style="width:11%">% Venda</th></tr></thead><tbody>
${c.comp.map(x => `<tr><td>${esc(x.g)}</td><td>${esc(x.d)}</td><td class="n">${num(x.v)}</td><td class="n">${c.preco ? pct((+x.v || 0) / c.preco * 100) : '—'}</td></tr>`).join('')}
<tr><td>Tributos Federais/Estaduais</td><td>Estimativa Simples Nacional (alíquota média estimada de ${pct(aliq)} sobre faturamento)</td><td class="n">${num(c.trib)}</td><td class="n">${c.preco ? pct(c.trib / c.preco * 100) : '—'}</td></tr>
<tr class="sub"><td>Subtotal (Custos + Desp.)</td><td>Custo Total Unitário</td><td class="n">${num(c.custo)}</td><td class="n">${c.preco ? pct(c.custo / c.preco * 100) : '—'}</td></tr>
<tr class="sub"><td>Lucro Líquido Estimado</td><td>Margem de Resultado Operacional</td><td class="n">${num(c.lucro)}</td><td class="n">${pct(c.margem)}</td></tr>
<tr class="fin"><td>PREÇO UNITÁRIO FINAL</td><td>Valor Ofertado na Proposta</td><td class="n">${num(c.preco)}</td><td class="n">100,00%</td></tr></tbody></table>`;
    const negativo = cs.filter(({ c }) => c.lucro < 0);
    return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Exequibilidade · ${esc(P.razao)} · PE ${esc(ctx.numero)} · ${esc(rotLote)}</title>
<style>${CSS_BARRA}
${CSS_GM}</style></head><body>${BARRA}<div class="folha"><table class="pag">
<tfoot class="rod"><tr><td>${esc(P.razaoCurta)} ${esc(P.rua.toUpperCase())}, ${esc(P.bairro.toUpperCase())} - ${esc(P.cidadeUf.toUpperCase().replace('/', ' - '))}. CEP: ${esc(P.cep)} | CNPJ: ${esc(P.cnpj)} | INSC. ESTADUAL: ${esc(P.ie)}<br>E-MAIL: ${esc(P.emailRodape)} | FONE: ${esc(P.fones)}<div class="pe"><span>Pregão Eletrônico nº ${esc(ctx.numero)} – ${esc(E.municipio)}</span><span></span></div></td></tr></tfoot>
<tbody><tr><td>
<div class="topo"><div class="mar"><div class="gm">${esc(sigla)}</div><div><b>${esc(marcaNome)}</b><span>${esc(P.razao)}</span></div></div>
<div class="dir">CNPJ: ${esc(P.cnpj)}<br>Insc. Estadual: ${esc(P.ie)}<br>${esc(P.cidadeAssin)} – ${esc(UFN[uf] || uf)}</div></div>
<h1>DEMONSTRAÇÃO E JUSTIFICATIVA DE EXEQUIBILIDADE DE PROPOSTA</h1>
<p class="sub1">Pregão Eletrônico nº ${esc(ctx.numero)} – Processo Administrativo nº ${esc(ctx.processo)}</p>
<div class="info"><b>ÓRGÃO CONTRATANTE:</b> ${esc(E.orgaoLongo || E.destinatario)}<br>
<b>OBJETO:</b> ${esc(E.objetoCurto || E.objeto)} (${esc(rotLote)} – Itens ${itens.map(i => +i.item).join(', ')})<br>
<b>LICITANTE:</b> ${esc(P.razao)} (${esc(P.regime)})<br>
<b>VALOR GLOBAL DO ${esc(rotLote.toUpperCase())}:</b> ${brl(tot.rec)} (${esc(extenso(tot.rec))})</div>
${negativo.length ? `<div class="alerta">ATENÇÃO (não enviar assim): ${negativo.map(({ it }) => 'Item ' + (+it.item)).join(', ')} com lucro NEGATIVO. Revise a composição de custos na aba Exequibilidade.</div>` : ''}
<h2>1. Preliminar e Fundamentação Jurídica</h2>
<p>A empresa <b>${esc(P.razao)}</b>, enquadrada como Microempresa/Empresa de Pequeno Porte (ME/EPP) nos termos da Lei Complementar nº 123/2006, vem, respeitosamente, por meio de sua representante legal, ${esc(P.assinNome.startsWith('Dra.') ? 'Dra. ' + P.rep : P.rep)}, apresentar a presente <b>Comprovação de Exequibilidade da Proposta Comercial</b> referente ao ${esc(rotLote)} do Pregão Eletrônico nº ${esc(ctx.numero)}.</p>
<p>Nos termos do art. 59, inciso III e § 2º, da Lei nº 14.133/2021, a Administração Pública deve assegurar à licitante a oportunidade de demonstrar a viabilidade econômica dos preços ofertados (presunção relativa de inexequibilidade: TCU, Acórdão 465/2024-Plenário). A presente peça evidencia, por meio de planilhas analíticas de composição de custos unitários e globais, que os valores propostos cobrem integralmente todos os insumos, mão de obra, encargos sociais, tributos, frete, seguro, personalização e despesas indiretas, assegurando ainda margem de lucro líquida sustentável.</p>
<h2>2. Fatores Competitivos que Garantem a Exequibilidade</h2>
<p>A capacidade de ofertar preços altamente competitivos sem comprometer a qualidade técnica exigida pelo Termo de Referência decorre dos seguintes diferenciais operacionais:</p>
<ul>
${marcaPropria ? `<li><b>Fabricação e Marca Própria:</b> A eliminação de intermediários comerciais permite a compra direta de matérias-primas em escala (${esc(mp)}), reduzindo significativamente o custo unitário.</li>` : `<li><b>Compra Direta de Fabricantes e Distribuidores:</b> A aquisição direta, em escala, dos produtos e insumos (${esc(mp)}) elimina intermediários e reduz significativamente o custo unitário.</li>`}
<li><b>Economia de Escala:</b> O volume total do ${esc(rotLote)} — <b>${inteiro(tot.q)} unidades</b> (${esc(volume)}) — otimiza o aproveitamento de matéria-prima (redução de perdas) e dilui os custos fixos operacionais e de personalização.</li>
<li><b>Regime Tributário Otimizado:</b> O enquadramento como ME/EPP (Simples Nacional) proporciona alíquota tributária efetiva reduzida em comparação a empresas de médio e grande porte.</li>
<li><b>Logística Consolidada:</b> O envio integral em remessa consolidada de acordo com as Ordens de Fornecimento dilui o custo do frete e seguro até o Município de ${esc(E.municipio)}.</li>
<li><b>Conformidade Técnica e Laboratorial:</b> Os custos com matérias-primas já contemplam materiais compatíveis com os laudos e especificações exigidos no edital (${esc(conformidade)}).</li>
</ul>
<h2>3. Planilha Analítica de Composição de Custos Unitários</h2>
${cs.map(tabelaItem).join('')}
<h2>4. Demonstrativo Financeiro Consolidado do ${esc(rotLote)}</h2>
<table class="cons"><thead><tr><th>Item</th><th>Descrição</th><th class="n">Qtd.</th><th class="n">Receita (R$)</th><th class="n">Custo + Trib. (R$)</th><th class="n">Lucro Líq. (R$)</th><th class="n">Margem</th></tr></thead><tbody>
${cs.map(({ it, c }) => `<tr><td><b>${+it.item}</b></td><td>${esc(nomeLimpo(it))}</td><td class="n">${inteiro(c.qtd)}</td><td class="n">${num(c.receita)}</td><td class="n">${num(c.custoTotal)}</td><td class="n">${num(c.lucroTotal)}</td><td class="n">${pct(c.margem)}</td></tr>`).join('')}
<tr class="t"><td>TOTAL</td><td>${esc(rotLote)} Consolidado</td><td class="n">${inteiro(tot.q)}</td><td class="n">${num(tot.rec)}</td><td class="n">${num(tot.cus)}</td><td class="n">${num(tot.luc)}</td><td class="n">${pct(margemTot)}</td></tr></tbody></table>
<p class="nota">Nota: Os custos unitários de cada item foram multiplicados pelas quantidades constantes da proposta comercial.</p>
<h2>5. Declaração Final de Exequibilidade e Compromisso</h2>
<p>Diante do exposto e dos demonstrativos técnicos e financeiros acima apresentados, a empresa <b>${esc(P.razao)}</b> declara e ratifica formalmente que:</p>
<ul>
<li>Todos os valores ofertados são <b>plenamente exequíveis</b>, cobrindo integralmente custos diretos, indiretos, mão de obra, encargos sociais e trabalhistas, tributos, frete, seguro até o destino e personalização dos itens, gerando ainda resultado financeiro positivo estimado em <b>${brl(tot.luc)} (${pct(margemTot)})</b>.</li>
<li>Os produtos serão confeccionados em estrita observância às especificações técnicas do Termo de Referência, incluindo apresentação tempestiva de <b>amostras físicas e respectivos laudos laboratoriais</b> quando convocada.</li>
<li>O prazo de entrega de <b>${prazo} (${esc(extenso(prazo).replace(/ reais?$/, ''))}) dias corridos</b>, contados do recebimento de cada Ordem de Fornecimento, será rigorosamente cumprido.</li>
</ul>
<p>Diante da plena demonstração de viabilidade econômica e operacional, requer-se a <b>aceitação e manutenção da proposta</b> da empresa para o ${esc(rotLote)} do Pregão Eletrônico nº ${esc(ctx.numero)}.</p>
<p style="text-align:center;margin-top:5mm">${esc(P.cidadeUf)}, ${dataHoje(false)}.</p>
<div class="assin"><div class="l"></div><b>${esc(P.razao.replace('COMERCIO', 'COMÉRCIO'))}</b>CNPJ: ${esc(P.cnpj)}<b>${esc(P.assinNome.startsWith('Dra.') ? 'Dra. ' + P.rep : P.rep)}</b>${esc(P.assinCargoLongo)} | CPF: ${esc(P.repCpf)}</div>
</td></tr></tbody></table></div></body></html>`;
  }

  // ═════════════ PEÇAS DO DOSSIÊ (20/12/2026): mesmo layout do Exequibilidade (CSS_GM, topo, info, h2, tabela, rodapé, assinatura) ═════════════
  const dtBr = d => d ? String(d).split('-').reverse().join('/') : '—';
  function perfilGM(ctx) {
    const P = { ...PERFIL_VAZIO, ...(ctx.perfil || {}) };
    P.razaoCurta = P.razaoCurta || P.razao; P.emailRodape = P.emailRodape || String(P.email).toUpperCase(); P.assinNome = P.assinNome || P.rep; P.assinCargoLongo = P.assinCargoLongo || P.assinCargo;
    const iniciais = String(P.razao).replace(/\b(LTDA|ME|EPP|EIRELI|S\/?A|COMERCIO|COMÉRCIO|E|DE|DA|DO)\b\.?/gi, ' ').trim().split(/\s+/).filter(Boolean);
    const sigla = iniciais.filter(w => w.length === 1).join('') || iniciais.slice(0, 2).map(w => w[0]).join('');
    const marcaNome = iniciais.find(w => w.length > 1) || P.razao, uf = String(P.cidadeUf).split('/')[1] || '';
    const UFN = { PA: 'Pará', BA: 'Bahia', SP: 'São Paulo', TO: 'Tocantins', MA: 'Maranhão', AM: 'Amazonas' };
    return { P, sigla, marcaNome, estado: UFN[uf] || uf };
  }
  const folhaGM = ({ P, sigla, marcaNome, estado }, titulo, rodapeTxt, corpo) => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(titulo)} · ${esc(P.razao)}</title>
<style>${CSS_BARRA}
${CSS_GM}
h2{break-after:avoid;page-break-after:avoid}table.cons tr{break-inside:avoid}table.cons td.st{font-weight:bold}.st-ok{color:#166534}.st-am{color:#92400e}.st-rs{color:#991b1b}</style></head><body>${BARRA}<div class="folha"><table class="pag">
<tfoot class="rod"><tr><td>${esc(P.razaoCurta)} ${esc(P.rua.toUpperCase())}, ${esc(P.bairro.toUpperCase())} - ${esc(P.cidadeUf.toUpperCase().replace('/', ' - '))}. CEP: ${esc(P.cep)} | CNPJ: ${esc(P.cnpj)} | INSC. ESTADUAL: ${esc(P.ie)}<br>E-MAIL: ${esc(P.emailRodape)} | FONE: ${esc(P.fones)}<div class="pe"><span>${esc(rodapeTxt)}</span><span></span></div></td></tr></tfoot>
<tbody><tr><td>
<div class="topo"><div class="mar"><div class="gm">${esc(sigla)}</div><div><b>${esc(marcaNome)}</b><span>${esc(P.razao)}</span></div></div>
<div class="dir">CNPJ: ${esc(P.cnpj)}<br>Insc. Estadual: ${esc(P.ie)}<br>${esc(P.cidadeAssin)} – ${esc(estado)}</div></div>
${corpo}
</td></tr></tbody></table></div></body></html>`;
  const assinGM = (P, extra = '') => `<p style="text-align:center;margin-top:5mm">${esc(P.cidadeUf)}, ${dataHoje(false)}.</p>
<div class="assin"><div class="l"></div><b>${esc(P.razao.replace('COMERCIO', 'COMÉRCIO'))}</b>CNPJ: ${esc(P.cnpj)}<b>${esc(P.assinNome.startsWith('Dra.') ? 'Dra. ' + P.rep : P.rep)}</b>${esc(P.assinCargoLongo)} | CPF: ${esc(P.repCpf)}</div>${extra}`;

  // ctx: { perfil, docs, pastas, interna (true = revisão com situação e pendências; false = relação para anexar), pastasIncluir, titulo2 }
  function relacaoDocumentos(ctx) {
    const G = perfilGM(ctx), P = G.P, interna = !!ctx.interna;
    const docs = (ctx.docs || []).filter(d => interna || (!['vencido', 'irregular'].includes(d.classe) && (!ctx.pastasIncluir || ctx.pastasIncluir.includes(String(d.codigo).slice(0, 2))) && !(ctx.excluir || []).includes(d.codigo)));
    const stCls = { ok: 'st-ok', atencao: 'st-am', vence: 'st-am', vencido: 'st-rs', irregular: 'st-rs' };
    const pend = docs.filter(d => d.classe && d.classe !== 'ok');
    const blocos = Object.entries(ctx.pastas || {}).map(([k, nome]) => {
      const ds = docs.filter(d => String(d.codigo).startsWith(k + '.')); if (!ds.length) return '';
      return `<h2>${esc(nome.replace(/^\d+ - /, k + '. '))}</h2>
<table class="cons"><thead><tr><th style="width:9%">Nº</th><th>Documento</th><th style="width:20%">Emissor</th><th class="n" style="width:10%">Emissão</th><th class="n" style="width:10%">Validade</th>${interna ? '<th style="width:11%">Situação</th>' : ''}</tr></thead><tbody>
${ds.map(d => `<tr><td><b>${esc(d.codigo)}</b></td><td>${esc(String(d.nome).replace(/^[\d.]+ · /, ''))}</td><td>${esc(d.emissor)}</td><td class="n">${dtBr(d.emissao)}</td><td class="n">${d.validade ? dtBr(d.validade) : 'indeterminada'}</td>${interna ? `<td class="st ${stCls[d.classe] || ''}">${esc(d.situacao)}</td>` : ''}</tr>`).join('')}
</tbody></table>`;
    }).join('');
    const titulo = interna ? 'RELATÓRIO DE REVISÃO DO DOSSIÊ DE HABILITAÇÃO' : 'RELAÇÃO DE DOCUMENTOS DE HABILITAÇÃO';
    const corpo = `<h1>${titulo}</h1>
<p class="sub1">${esc(ctx.titulo2 || (interna ? 'Uso interno – não anexar ao certame' : 'Documentos apresentados para habilitação – Lei nº 14.133/2021, arts. 62 a 70'))}</p>
<div class="info"><b>LICITANTE:</b> ${esc(P.razao)} (${esc(P.regime)})<br>
<b>CNPJ:</b> ${esc(P.cnpj)} &nbsp;|&nbsp; <b>INSC. ESTADUAL:</b> ${esc(P.ie)}<br>
<b>ENDEREÇO:</b> ${esc(P.rua)}, ${esc(P.bairro)}, ${esc(P.cidadeUf)}, CEP ${esc(P.cep)}<br>
<b>${interna ? 'CONFERIDO EM' : 'DATA'}:</b> ${dtBr(ctx.dataRef)} &nbsp;|&nbsp; <b>DOCUMENTOS:</b> ${docs.length}</div>
${interna && pend.length ? `<div class="alerta">${pend.filter(d => ['vencido', 'irregular'].includes(d.classe)).length} documento(s) vencido(s) ou irregular(es) e ${pend.filter(d => !['vencido', 'irregular'].includes(d.classe)).length} em atenção. Resolver antes do próximo certame (seção final).</div>` : ''}
${blocos}
${interna ? `<h2>Pendências antes do próximo certame</h2><ul>${pend.map(d => `<li><b>${esc(d.codigo)} · ${esc(d.situacao)}:</b> ${esc(d.alerta || ('Validade ' + dtBr(d.validade) + '.'))}</li>`).join('')}</ul>
<p class="nota">Documentos oficiais (certidões, atestados, balanços e contrato social) foram mantidos no original: só foram renomeados e organizados. Alterar o layout de documento emitido ou assinado por terceiros o invalida.</p>`
      : `<h2>Declaração</h2><p>A empresa <b>${esc(P.razao)}</b>, por sua representante legal, declara que os documentos acima relacionados são cópias fiéis dos originais, encontram-se dentro do prazo de validade na data de sua apresentação e comprovam a habilitação jurídica, a regularidade fiscal, social e trabalhista, a qualificação econômico-financeira e a qualificação técnica exigidas no instrumento convocatório, comprometendo-se a apresentar os originais ou a promover diligência sempre que solicitado pelo agente de contratação.</p>${assinGM(P)}`}`;
    return folhaGM(G, titulo, interna ? 'Dossiê de habilitação – uso interno' : 'Relação de documentos de habilitação', corpo);
  }

  // ctx: { perfil, exercicio, ac, rlp, pc, elp, at, contadora:{nome, crc}, fonte }
  function declaracaoIndices(ctx) {
    const G = perfilGM(ctx), P = G.P, x = k => +ctx[k] || 0;
    const ind = (a, b) => b ? Math.round(a / b * 100) / 100 : 0;
    const LC = ind(x('ac'), x('pc')), LG = ind(x('ac') + x('rlp'), x('pc') + x('elp')), SG = ind(x('at'), x('pc') + x('elp'));
    const C = ctx.contadora || {};
    const corpo = `<h1>DECLARAÇÃO DE ÍNDICES FINANCEIROS</h1>
<p class="sub1">Qualificação Econômico-Financeira – Exercício Social de ${esc(ctx.exercicio)} (Lei nº 14.133/2021, art. 69)</p>
<div class="info"><b>LICITANTE:</b> ${esc(P.razao)} (${esc(P.regime)})<br>
<b>CNPJ:</b> ${esc(P.cnpj)} &nbsp;|&nbsp; <b>INSC. ESTADUAL:</b> ${esc(P.ie)}<br>
<b>FONTE:</b> ${esc(ctx.fonte || 'Balanço Patrimonial do exercício')}</div>
<h2>1. Declaração</h2>
<p>A empresa <b>${esc(P.razao)}</b>, inscrita no CNPJ sob o nº ${esc(P.cnpj)}, com sede na ${esc(P.rua)}, ${esc(P.bairro)}, ${esc(P.cidadeUf)}, CEP ${esc(P.cep)}, neste ato representada por ${esc(P.rep)}, ${esc(String(P.repNac).toLowerCase())}, ${esc(String(P.repProf).toLowerCase())}, CPF nº ${esc(P.repCpf)}, juntamente com sua contadora responsável${C.nome ? `, ${esc(C.nome)}, CRC nº ${esc(C.crc)}` : ''}, DECLARA que os índices abaixo foram extraídos integralmente do Balanço Patrimonial do exercício social de ${esc(ctx.exercicio)} e correspondem à real situação econômico-financeira da empresa, comprometendo-se a apresentar as demonstrações contábeis sempre que solicitado.</p>
<h2>2. Índices do Exercício ${esc(ctx.exercicio)}</h2>
<table class="cons"><thead><tr><th>Índice</th><th>Fórmula</th><th class="n">Numerador (R$)</th><th class="n">Denominador (R$)</th><th class="n">Resultado</th></tr></thead><tbody>
<tr><td><b>Liquidez Geral (LG)</b></td><td>(AC + RLP) / (PC + ELP)</td><td class="n">${num(x('ac') + x('rlp'))}</td><td class="n">${num(x('pc') + x('elp'))}</td><td class="n"><b>${num(LG)}</b></td></tr>
<tr><td><b>Solvência Geral (SG)</b></td><td>AT / (PC + ELP)</td><td class="n">${num(x('at'))}</td><td class="n">${num(x('pc') + x('elp'))}</td><td class="n"><b>${num(SG)}</b></td></tr>
<tr><td><b>Liquidez Corrente (LC)</b></td><td>AC / PC</td><td class="n">${num(x('ac'))}</td><td class="n">${num(x('pc'))}</td><td class="n"><b>${num(LC)}</b></td></tr>
<tr class="t"><td>RESULTADO</td><td colspan="3">Todos os índices ${LG > 1 && SG > 1 && LC > 1 ? 'SUPERIORES a 1 (um), atendendo ao parâmetro usual dos editais' : 'devem ser conferidos: há índice igual ou inferior a 1 (um)'}</td><td class="n"></td></tr>
</tbody></table>
<p class="nota">AC = Ativo Circulante · RLP = Realizável a Longo Prazo · PC = Passivo Circulante · ELP = Exigível a Longo Prazo (Passivo Não Circulante) · AT = Ativo Total.</p>
${assinGM(P, C.nome ? `<div class="assin"><div class="l"></div><b>${esc(C.nome)}</b>Contadora – CRC nº ${esc(C.crc)}</div>` : '')}`;
    return folhaGM(G, `Declaração de Índices Financeiros ${ctx.exercicio}`, `Declaração de índices financeiros – exercício ${ctx.exercicio}`, corpo);
  }

  // ═════════════ DECLARAÇÕES DO EDITAL (21/12/2026): layout GM; texto = modelo do próprio edital (Anexo) ou o padrão da Lei 14.133 ═════════════
  // padrão quando o edital não traz modelo: cada item com a base legal (conferida no texto da Lei 14.133/2021)
  const DECL_PADRAO = [
    ['menor', 'para fins do disposto no inciso VI do art. 68 da Lei nº 14.133/2021, que não emprega menor de 18 (dezoito) anos em trabalho noturno, perigoso ou insalubre e não emprega menor de 16 (dezesseis) anos, salvo a partir de 14 (quatorze) anos, na condição de aprendiz, nos termos do inciso XXXIII do art. 7º da Constituição Federal;'],
    ['habilitacao', 'que cumpre plenamente os requisitos de habilitação definidos no edital, respondendo pela veracidade das informações prestadas, na forma do art. 63, inciso I, da Lei nº 14.133/2021;'],
    ['pcd', 'que cumpre as exigências de reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social, previstas em lei e em outras normas específicas (art. 63, inciso IV, da Lei nº 14.133/2021 e art. 93 da Lei nº 8.213/1991);'],
    ['custos', 'que sua proposta econômica compreende a integralidade dos custos para atendimento dos direitos trabalhistas assegurados na Constituição Federal, nas leis trabalhistas, nas normas infralegais, nas convenções coletivas de trabalho e nos termos de ajustamento de conduta vigentes na data de entrega das propostas (art. 63, § 1º, da Lei nº 14.133/2021);'],
    ['impeditivo', 'que inexistem fatos impeditivos para a sua habilitação e que não se encontra declarada inidônea, nem suspensa ou impedida de licitar e contratar com a Administração Pública (arts. 14 e 156 da Lei nº 14.133/2021), ciente da obrigatoriedade de declarar ocorrências posteriores;'],
    ['degradante', 'que não possui, em sua cadeia produtiva, empregados executando trabalho degradante ou forçado, observando o disposto nos incisos III e IV do art. 1º e no inciso III do art. 5º da Constituição Federal;'],
    ['vinculo', 'que não mantém vínculo de natureza técnica, comercial, econômica, financeira, trabalhista ou civil com dirigente do órgão ou entidade contratante ou com agente público que desempenhe função na licitação ou atue na fiscalização ou na gestão do contrato, nem é cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, de qualquer deles (art. 14, inciso IV, da Lei nº 14.133/2021);'],
    ['independente', 'que a proposta apresentada foi elaborada de maneira independente, sem consulta, troca de informações ou acordo com qualquer outro participante do certame;'],
    ['ciencia', 'que está ciente e concorda com as condições contidas no edital e em seus anexos.'],
  ];
  function declaracoesEdital(ctx) {
    const G = perfilGM(ctx), P = G.P, its = (ctx.itens || []).filter(t => String(t || '').trim());
    const ref = `${ctx.modalidade || 'Pregão Eletrônico'} nº ${ctx.numero || '____'}${ctx.processo ? ` (Processo nº ${ctx.processo})` : ''}`;
    const corpo = `<h1>DECLARAÇÕES</h1>
<p class="sub1">${esc(ctx.anexo ? `${ctx.anexo} do edital – modelo do próprio edital` : 'Declarações exigidas – Lei nº 14.133/2021')} · ${esc(ref)}</p>
<div class="info"><b>AO:</b> ${esc(ctx.orgao || '')}<br>
<b>LICITANTE:</b> ${esc(P.razao)} (${esc(P.regime)})<br>
<b>CNPJ:</b> ${esc(P.cnpj)} &nbsp;|&nbsp; <b>INSC. ESTADUAL:</b> ${esc(P.ie)}<br>
<b>OBJETO:</b> ${esc(ctx.objeto || '')}</div>
<p>A empresa <b>${esc(P.razao)}</b>, inscrita no CNPJ sob o nº ${esc(P.cnpj)}, com sede na ${esc(P.rua)}, ${esc(P.bairro)}, ${esc(P.cidadeUf)}, CEP ${esc(P.cep)}, por intermédio de sua representante legal, ${esc(P.rep)}, portadora da Carteira de Identidade nº ${esc(P.repRg)} e do CPF nº ${esc(P.repCpf)}, <b>DECLARA</b>, sob as penas da lei, para fins de participação no ${esc(ref)}:</p>
<ol style="margin:0 0 2mm;padding-left:6mm">${its.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
${assinGM(P)}`;
    return folhaGM(G, 'Declarações', `Declarações · ${ref}`, corpo);
  }
  // enquadramento ME/EPP: LC 123/2006 (art. 3º e § 4º, arts. 42 a 49) + Lei 14.133/2021 (art. 4º, §§ 1º a 3º)
  function declaracaoMeEpp(ctx) {
    const G = perfilGM(ctx), P = G.P, porte = ctx.porte === 'ME' ? 'MICROEMPRESA' : 'EMPRESA DE PEQUENO PORTE';
    const ref = `${ctx.modalidade || 'Pregão Eletrônico'} nº ${ctx.numero || '____'}`;
    const extras = (ctx.extras || []).filter(t => String(t || '').trim());
    const corpo = `<h1>DECLARAÇÃO DE ENQUADRAMENTO COMO ${porte}</h1>
<p class="sub1">${esc(ctx.anexo ? `${ctx.anexo} do edital · ` : '')}${esc(ref)} – Lei Complementar nº 123/2006</p>
<div class="info"><b>AO:</b> ${esc(ctx.orgao || '')}<br>
<b>LICITANTE:</b> ${esc(P.razao)} &nbsp;|&nbsp; <b>CNPJ:</b> ${esc(P.cnpj)}<br>
<b>ENDEREÇO:</b> ${esc(P.rua)}, ${esc(P.bairro)}, ${esc(P.cidadeUf)}, CEP ${esc(P.cep)}</div>
<p>A empresa <b>${esc(P.razao)}</b>, inscrita no CNPJ sob o nº ${esc(P.cnpj)}, por intermédio de sua representante legal, ${esc(P.rep)}, CPF nº ${esc(P.repCpf)}, <b>DECLARA</b>, sob as penas da lei, que está enquadrada como <b>${porte.toLowerCase()}</b>, nos termos do art. 3º da Lei Complementar nº 123/2006, não havendo nenhum dos impedimentos previstos no § 4º do mesmo artigo, e que está apta a usufruir do tratamento favorecido estabelecido nos arts. 42 a 49 daquela Lei, ciente da obrigatoriedade de declarar ocorrências posteriores.</p>
<p>Declara ainda que observa os limites do art. 4º, §§ 1º a 3º, da Lei nº 14.133/2021: no ano-calendário de realização da licitação, não celebrou contratos com a Administração Pública cujos valores somados extrapolem a receita bruta máxima admitida para fins de enquadramento como empresa de pequeno porte.</p>
${extras.length ? `<ol style="margin:0 0 2mm;padding-left:6mm">${extras.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
${assinGM(P)}`;
    return folhaGM(G, 'Declaração ME/EPP', `Declaração de enquadramento ME/EPP · ${ref}`, corpo);
  }

  function abrir(html, nome) {
    const w = window.open('', '_blank');
    if (!w) { alert('O navegador bloqueou a janela nova. Libere pop-ups para o IMPERIUM.'); return; }
    w.document.open(); w.document.write(html); w.document.close();
    if (nome) try { w.document.title = nome; } catch (e) {}
  }

  window.IMP_MODELOS = { proposta, exequibilidade, relacaoDocumentos, declaracaoIndices, declaracoesEdital, declaracaoMeEpp, DECL_PADRAO, abrir, contas, composicaoPadrao, extenso, semearPE071, PERFIL_GM, PERFIL_VAZIO, CAMPOS_PERFIL, EDITAL_071, PRODUTO };
})();
