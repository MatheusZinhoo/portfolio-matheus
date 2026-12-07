// Todo o conteúdo do portfólio fica aqui. Para mudar um texto, mude só este arquivo.

export const EMAIL = 'matheuscardozoesilva@gmail.com'
export const TELEFONE = '(47) 99655-9713'
export const WHATSAPP = 'https://wa.me/5547996559713?text=Oi%20Matheus!%20Vi%20seu%20portf%C3%B3lio.'
export const LINKEDIN = 'https://www.linkedin.com/in/matheus-cardozo-e-silva-1bb743251/'
export const GITHUB = 'https://github.com/MatheusZinhoo'
export const REPO = 'https://github.com/MatheusZinhoo/portfolio-matheus'
export const CURRICULO = './curriculo-matheus-cardozo.pdf'

// Cada camada tem uma cor fixa, usada igual no trace, no diagrama da stack e nos projetos.
export const NOME_CAMADA = {
  interface: 'Interface',
  api: 'API',
  banco: 'Banco de dados',
  automacao: 'Automação',
  externo: 'Serviço externo',
  producao: 'Produção',
}

/* ------------------------------------------------------------------ trace do topo
   Três fluxos do meu trabalho, desenhados como um rastreamento de requisição.
   ini e dur na mesma unidade de "total" (milissegundos). nivel = recuo na árvore. */
export const CENARIOS = [
  {
    id: 'ordem',
    aba: 'Baixa de ordem',
    metodo: 'POST',
    alvo: '/api/ordens/4817/baixa',
    status: '200 OK',
    total: 212,
    legenda: 'Baixa de uma ordem de produção: a tela valida, a API confere a permissão e o banco grava tudo numa transação.',
    spans: [
      { ini: 0, dur: 12, nivel: 0, camada: 'interface', nome: 'OrdemBaixa.jsx', faz: 'valida as quantidades', detalhe: 'Erro de digitação é barrado na tela, antes de sair qualquer requisição.' },
      { ini: 12, dur: 184, nivel: 0, camada: 'interface', nome: 'fetch()', faz: 'chama a API', detalhe: 'O botão fica travado até a resposta, para a mesma baixa não ir duas vezes.' },
      { ini: 20, dur: 168, nivel: 1, camada: 'api', nome: 'Ordens.Baixar()', faz: 'rota REST', detalhe: 'Classe %CSP.REST no InterSystems IRIS: recebe o pedido e orquestra a baixa.' },
      { ini: 24, dur: 9, nivel: 2, camada: 'api', nome: 'TemPermissao()', faz: 'confere o perfil', detalhe: 'Cada usuário só altera o que o perfil dele permite.' },
      { ini: 36, dur: 30, nivel: 2, camada: 'banco', nome: 'SELECT insumos', faz: 'insumos previstos', detalhe: 'Consulta SQL no IRIS pelos insumos da ordem.' },
      { ini: 70, dur: 104, nivel: 2, camada: 'banco', nome: 'TSTART … TCOMMIT', faz: 'em transação', detalhe: 'Tudo numa transação: se um passo falha, nada fica gravado pela metade.' },
      { ini: 176, dur: 8, nivel: 2, camada: 'api', nome: 'Log.Registrar()', faz: 'auditoria', detalhe: 'Deixa rastro para o suporte responder o que aconteceu com a ordem.' },
      { ini: 198, dur: 14, nivel: 0, camada: 'interface', nome: 'atualizaTela()', faz: 'mostra o novo saldo', detalhe: 'O saldo novo aparece sem recarregar a página.' },
    ],
  },
  {
    id: 'horas',
    aba: 'Apontamento de horas',
    metodo: 'JOB',
    alvo: 'python sync_horas.py',
    status: 'concluído',
    total: 3800,
    emSegundos: true,
    legenda: 'Script diário: as horas do Clockify viram worklogs no Jira, e quem esqueceu de apontar recebe um e-mail.',
    spans: [
      { ini: 0, dur: 3800, nivel: 0, camada: 'automacao', nome: 'sync_horas.py', faz: 'execução diária', detalhe: 'Roda sozinho todo dia, sem ninguém da equipe precisar lembrar.' },
      { ini: 40, dur: 600, nivel: 1, camada: 'externo', nome: 'GET clockify', faz: 'horas do dia', detalhe: 'API do Clockify: as entradas de toda a equipe no dia.' },
      { ini: 660, dur: 170, nivel: 1, camada: 'automacao', nome: 'pandas.groupby()', faz: 'soma por tarefa', detalhe: 'As entradas são agrupadas por pessoa e pela chave da tarefa no Jira.' },
      { ini: 850, dur: 2050, nivel: 1, camada: 'externo', nome: 'POST jira/worklog', faz: '14 lançamentos', detalhe: 'Cada grupo vira um worklog na tarefa certa do Jira.' },
      { ini: 2920, dur: 230, nivel: 1, camada: 'automacao', nome: 'confere_equipe()', faz: 'quem não apontou', detalhe: 'Compara a equipe com quem registrou horas no dia.' },
      { ini: 3170, dur: 590, nivel: 1, camada: 'externo', nome: 'smtp.send()', faz: '2 lembretes', detalhe: 'Quem esqueceu recebe o lembrete por e-mail no mesmo dia.' },
    ],
  },
  {
    id: 'pizza',
    aba: 'Pedido na pizzaria',
    metodo: 'CLICK',
    alvo: 'forno-lima › Enviar pedido',
    status: 'pronto',
    total: 9,
    link: './sites/forno-lima/',
    legenda: 'Site de demonstração: o carrinho soma, aplica a taxa do bairro e manda o pedido pronto para o WhatsApp.',
    spans: [
      { ini: 0, dur: 1.4, nivel: 0, camada: 'interface', nome: 'adiciona()', faz: 'pizza grande no carrinho', detalhe: 'Tamanho e sabor entram no carrinho com o preço certo.' },
      { ini: 1.4, dur: 2.2, nivel: 0, camada: 'interface', nome: 'totaliza()', faz: 'subtotal e taxa', detalhe: 'Soma os itens e aplica a taxa de entrega.' },
      { ini: 2.1, dur: 0.8, nivel: 1, camada: 'interface', nome: 'taxa do bairro', faz: 'Vila Nova: R$ 7', detalhe: 'Cada bairro tem a sua taxa; quem retira no balcão ganha 10% de desconto.' },
      { ini: 3.8, dur: 2.6, nivel: 0, camada: 'interface', nome: 'desenha()', faz: 'redesenha o carrinho', detalhe: 'O carrinho mostra o total novo na hora.' },
      { ini: 6.6, dur: 2.4, nivel: 0, camada: 'externo', nome: 'WhatsApp', faz: 'pedido formatado', detalhe: 'O pedido chega pronto na pizzaria, sem comissão de aplicativo.' },
    ],
  },
]

/* ------------------------------------------------------------------ camadas da stack */
export const CAMADAS = [
  {
    id: 'interface',
    nome: 'Interface',
    techs: 'React, JavaScript, HTML e CSS, Tailwind CSS',
    texto: 'As telas das duas plataformas SaaS e os sites deste portfólio.',
  },
  {
    id: 'api',
    nome: 'API',
    techs: 'REST, ObjectScript, Node.js, Java',
    texto: 'Rotas REST com a regra de negócio e a checagem de permissão.',
  },
  {
    id: 'banco',
    nome: 'Banco de dados',
    techs: 'InterSystems IRIS e Caché, SQL, Oracle e APEX, Firebase',
    texto: 'Modelagem, consultas e transações no IRIS e no Caché.',
  },
  {
    id: 'automacao',
    nome: 'Automação',
    techs: 'Python, requests, pandas, APIs do Jira e do Clockify',
    texto: 'Tarefa repetida vira script. O principal sincroniza Clockify e Jira todo dia.',
  },
  {
    id: 'producao',
    nome: 'Produção',
    techs: 'Requisitos, implantação, suporte',
    texto: 'Contato técnico dos clientes: requisitos, implantação e correções.',
  },
]

export const EXTRAS = 'Também: Flutter e Dart no mobile; Git, Jira e IA no dia a dia.'

/* ------------------------------------------------------------------ projetos */
export const CODIGO_HORAS = `def sincroniza(dia: date) -> None:
    entradas = clockify.horas_do_dia(dia)

    por_tarefa = (
        pd.DataFrame(entradas)
        .groupby(["chave", "usuario"], as_index=False)["segundos"]
        .sum()
    )
    for t in por_tarefa.itertuples():
        jira.lanca_worklog(t.chave, t.usuario, t.segundos, dia)

    # quem não registrou nada hoje recebe um lembrete
    faltando = equipe() - set(por_tarefa["usuario"])
    for pessoa in sorted(faltando):
        email.lembrete(pessoa, dia)`

export const DEMOS = [
  { id: 'forno-lima', nome: 'Forno Lima', tipo: 'Pizzaria com delivery', faz: 'Monta o pedido, calcula a taxa de entrega por bairro e manda tudo pronto para o WhatsApp.' },
  { id: 'corte-reto', nome: 'Corte Reto', tipo: 'Painel de gestão de barbearia', faz: 'Seis telas navegáveis: faturamento, agenda, clientes, serviços e caixa, com filtro de período.' },
  { id: 'agenda-no-zap', nome: 'Agenda no Zap', tipo: 'Assistente de WhatsApp', faz: 'Demonstração interativa de um bot que conversa com o cliente e agenda o horário sozinho.' },
  { id: 'vale-auto', nome: 'Vale Auto', tipo: 'Oficina mecânica', faz: 'Serviços com preço, escolha de dia e hora livres e orçamento pelo WhatsApp.' },
  { id: 'casa-ipe', nome: 'Casa Ipê', tipo: 'Salão de beleza', faz: 'O cliente monta a visita e vê na hora quanto tempo leva e quanto custa.' },
  { id: 'bom-faro', nome: 'Bom Faro', tipo: 'Pet shop', faz: 'Calculadora do banho e tosa pelo porte, pela pelagem e pelo serviço escolhido.' },
  { id: 'forja-academia', nome: 'Forja', tipo: 'Academia', faz: 'Planos sem taxa de matrícula e a grade de aulas da semana com filtro.' },
  { id: 'studio-nina', nome: 'Studio Nina', tipo: 'Unhas e cílios', faz: 'Tabela de preço fechado e a cor do esmalte escolhida antes de chegar.' },
  { id: 'clinica-serena', nome: 'Clínica Serena', tipo: 'Estética', faz: 'Tratamentos, equipe e o passo a passo da primeira avaliação.' },
  { id: 'torra-nove', nome: 'Torra Nove', tipo: 'Cafeteria', faz: 'Cardápio, origem dos grãos e horários, com cara de torrefação de bairro.' },
]

export const OUTROS = [
  {
    nome: 'MiniBlog',
    texto: 'Blog com login e rotas protegidas.',
    stack: 'React, React Router, Firebase',
    camadas: ['interface', 'banco'],
    link: 'https://github.com/MatheusZinhoo/MiniBlog',
  },
  {
    nome: 'FastLocation',
    texto: 'Consulta de CEP com histórico offline e rota até o endereço.',
    stack: 'Flutter, Dart, MobX, Hive',
    camadas: ['interface', 'externo', 'banco'],
    link: 'https://github.com/MatheusZinhoo/LocationFlutter',
  },
]

/* ------------------------------------------------------------------ trajetória */
export const TRAJETORIA = [
  {
    quando: 'out/2024 até hoje',
    cargo: 'Desenvolvedor de Software',
    empresa: 'Widelab',
    itens: [
      'Duas plataformas SaaS em produção, do banco IRIS à tela em React.',
      'Contato técnico dos clientes: requisitos, implantação e suporte.',
      'Automações em Python com as APIs do Jira e do Clockify.',
    ],
  },
  {
    quando: 'mar/2024 a out/2024',
    cargo: 'Estágio em desenvolvimento',
    empresa: 'Systêxtil',
    itens: ['Java, SQL e Oracle APEX no ERP têxtil da empresa.'],
  },
  {
    quando: 'out/2021 a fev/2024',
    cargo: 'Operador de laboratório de ensaios',
    empresa: 'WEG',
    itens: ['Ensaios elétricos em capacitores e controle de qualidade.'],
  },
]

export const FORMACAO = 'Análise e Desenvolvimento de Sistemas no SENAI/SC, em andamento.'
