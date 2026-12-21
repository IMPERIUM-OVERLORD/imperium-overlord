SUBN = {
  'regiao:prefrontal': [
    ('Meta do mês', 'Um número só no comando. Tudo que não empurra esse número espera.'),
    ('Portão de margem', 'Nenhum anúncio sobe sem a conta fechar: preço − custo − frete − taxas − câmbio. Se não sobra, não sobe.'),
    ('Zero achismo', 'Custo, preço e estoque só valem lidos na fonte, ao vivo. Memória é pista, não fato.'),
    ('Uma coisa por vez', 'Passo pequeno, conferido, e só então o próximo.')],
  'regiao:recompensa': [
    ('R$ 20 mil com um cliente', 'Foto parada virou vídeo, o vídeo virou anúncio, o anúncio virou contrato. O método nasceu aqui.'),
    ('Placas NFC', 'Produto físico: o cliente encosta o celular e cai direto na avaliação ou no WhatsApp da loja.'),
    ('Produtos digitais', 'Skills e métodos empacotados: cria uma vez, vende quantas vezes quiser.'),
    ('O que vende vira padrão', 'Criativo que converteu volta para o cérebro e vira molde do próximo.')],
  'regiao:orbitofrontal': [
    ('CPA máximo', 'Quanto dá para pagar por venda no anúncio sem prejuízo. Calculado antes de gastar R$ 1.'),
    ('ROAS de empate', 'O mínimo que a campanha precisa devolver. Abaixo disso, ela pausa.'),
    ('Corte rápido', 'O que dá prejuízo sai no mesmo dia, sem apego.'),
    ('Preço com folga', 'Preço que paga taxa, câmbio e ainda deixa lucro de verdade.')],
  'regiao:premotor': [
    ('Da ideia ao anúncio no mesmo dia', 'Produto, página, criativo e checkout montados em sequência, sem travar.'),
    ('Foto → vídeo de 5 s', 'Uma foto do produto vira um vídeo curto que para o dedo no feed.'),
    ('Checkout direto', 'Um clique no botão e a pessoa já está pagando.'),
    ('Fábrica de vídeos', 'Roteiro, voz, edição e agendamento saem de uma esteira só.')],
  'regiao:social': [
    ('X1: o "vou pensar"', 'Cola a conversa e recebe duas respostas prontas para destravar a venda.'),
    ('Temperatura do lead', 'Frio, morno ou quente: o cérebro lê e sugere o próximo passo.'),
    ('Prova social', 'Resultado de cliente vira argumento no próximo atendimento.'),
    ('Indicação', 'Cliente satisfeito indica. O cérebro lembra de pedir.')],
  'regiao:linguagem': [
    ('Copy sem cara de IA', 'Texto que soa gente: direto, sem clichê, sem enrolação.'),
    ('Gancho em pergunta', 'Short com pergunta no título e pedido de comentário: o formato que mais rendeu views.'),
    ('Roteiro de anúncio', 'Problema, prova, oferta e chamada, em 20 segundos.'),
    ('SEO do vídeo', 'Título, descrição e tags pensados para busca.')],
  'regiao:hipocampo': [
    ('Lembra de cada cliente', 'Quem é, o que comprou, o que perguntou. Nada se perde entre uma conversa e outra.'),
    ('Busca em 0,1 s', 'Pergunta e o cérebro acha a nota, o número ou a decisão certa.'),
    ('Nada do zero', 'Antes de construir, ele procura o que já existe e reaproveita.'),
    ('Arquivo de criativos', 'Os anúncios que venderam ficam guardados com o resultado de cada um.')],
  'regiao:talamo': [
    ('Uma central só', 'Lead, pedido, mensagem e alerta entram por um lugar e vão para a região certa.'),
    ('Painel único', 'Dinheiro, loja, marketing e produção na mesma tela.'),
    ('Prioridade automática', 'O que dá dinheiro hoje aparece primeiro.')],
  'regiao:modopadrao': [
    ('Próximo produto', 'Enquanto um vende, o cérebro já pensa o seguinte.'),
    ('Banco de ideias', 'Ideia anotada vira skill quando se repete.'),
    ('Visão do ano', 'Metas grandes quebradas em passos da semana.')],
  'regiao:hipotalamo': [
    ('Roda enquanto você dorme', 'Agendamentos, backups e relatórios acontecem sem você.'),
    ('Sem sobrecarga', 'Limite de máquina e pausas: o sistema não trava no meio da venda.'),
    ('Ritmo sustentável', 'Trabalho que se repete vira automático e libera seu tempo.')],
  'regiao:cerebelo': [
    ('Leads entram sozinhos', 'Formulário, WhatsApp e anúncio caem direto no painel.'),
    ('Agenda de postagem', 'Vídeo aprovado é agendado na hora.'),
    ('Backup automático', 'Tudo salvo e versionado, toda semana.'),
    ('Relatório do dia', 'O que vendeu, o que gastou e o que sobrou.')],
  'regiao:tronco': [
    ('Seus dados com você', 'Roda no seu computador. Nada de mensalidade de plataforma.'),
    ('Funciona offline', 'O núcleo não depende de internet para pensar.'),
    ('Base limpa', 'Você molda para a sua realidade e conecta o que já sabe.')],
  'regiao:medula': [
    ('Pixel e compra', 'Cada venda volta para o anúncio como sinal de conversão.'),
    ('Loja', 'Produto, estoque e checkout conectados.'),
    ('WhatsApp', 'Atendimento que vira pedido.'),
    ('YouTube e TikTok', 'Vídeos saem da fábrica direto para o canal.')],
}
SUBN = {k: [{'t': t, 'd': d} for t, d in v] for k, v in SUBN.items()}
CAPS = """const CAPACIDADES = [
  { n: '01', nome: 'Recuperação', desc: 'Acha em 0,1 s o cliente, o número ou a decisão que você precisa para vender.', chave: 'Busca → resposta' },
  { n: '02', nome: 'Reflexo', desc: 'Lead, pedido e mensagem são tratados sozinhos, sem esperar você.', chave: 'Automação' },
  { n: '03', nome: 'Vigência', desc: 'A decisão mais nova vence: preço, oferta e regra sempre atualizados.', chave: 'Última decisão' },
  { n: '04', nome: 'Aprendizagem', desc: 'O que vendeu vira molde; o que deu prejuízo vira trava.', chave: 'Erro → regra' },
  { n: '05', nome: 'Disciplina', desc: 'Nenhum anúncio sobe sem a margem fechar. Sem achismo com dinheiro.', chave: 'Portão de margem' },
  { n: '06', nome: 'Saúde', desc: 'Check-up do sistema todo dia: o que quebrou avisa antes de custar venda.', chave: 'Check-up' },
  { n: '07', nome: 'Segurança', desc: 'Backup e conferência antes de cada mudança. Seus dados ficam com você.', chave: 'Backup' },
  { n: '08', nome: 'Continuidade', desc: 'Retoma de onde parou: nenhuma venda, cliente ou ideia fica para trás.', chave: 'Memória viva' }
];"""
PAPEL = {
  'prefrontal': 'Estratégia: metas, regras e o portão de margem.', 'recompensa': 'Renda: o que dá dinheiro e merece repetir.',
  'orbitofrontal': 'Valor e risco: CPA, ROAS e preço com lucro.', 'premotor': 'Execução: da ideia ao anúncio no mesmo dia.',
  'social': 'Clientes: atendimento e fechamento no X1.', 'linguagem': 'Mídias: copy, roteiro e vídeo.',
  'hipocampo': 'Memória: clientes, números e o que já funcionou.', 'talamo': 'Central: recebe tudo e distribui.',
  'modopadrao': 'Visão: o próximo produto e as ideias.', 'hipotalamo': 'Ritmo: o que roda enquanto você dorme.',
  'cerebelo': 'Automação: leads, agenda e relatórios sozinhos.', 'tronco': 'Base: roda no seu PC, dados com você.',
  'medula': 'Conexões: loja, pixel, WhatsApp e canais.'}
