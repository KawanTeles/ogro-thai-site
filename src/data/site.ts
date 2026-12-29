/**
 * Conteúdo do site. Tudo aqui é fictício e pode ser substituído.
 * Textos, contatos, horários, preços, equipe e caminhos de imagens ficam neste arquivo.
 */
export const site = {
  nome: 'Ogro Thai',
  modalidade: 'Muaythai',
  avisoDemo: 'Site demonstrativo. Informações ilustrativas.',

  contato: {
    telefone: '(00) 00000-0000',
    endereco: 'Rua Exemplo, 000 — Bairro Exemplo',
    instagram: '@ogrothai (exemplo)',
    horario: ['Segunda a sexta: 07h às 22h', 'Sábado: 09h às 13h'],
  },

  whatsapp: {
    rotulo: 'WhatsApp',
    rotuloFlutuante: 'Fale conosco no WhatsApp',
    titulo: 'Este é um site de demonstração',
    texto:
      'O botão de WhatsApp não envia mensagem para ninguém. Numa versão real, ele abriria a conversa com a recepção da academia.',
    fechar: 'Entendi',
  },

  menu: [
    { href: '#inicio', rotulo: 'Início' },
    { href: '#sobre', rotulo: 'Sobre' },
    { href: '#modalidades', rotulo: 'Modalidades' },
    { href: '#horarios', rotulo: 'Horários' },
    { href: '#estrutura', rotulo: 'Estrutura' },
    { href: '#contato', rotulo: 'Contato' },
  ],

  botaoAgendar: 'Agendar aula',

  abertura: {
    selo: `Academia Ogro Thai · desde ${new Date().getFullYear() - 9}`,
    linhas: [
      { texto: 'Treino sério,', destaque: false },
      { texto: 'academia acolhedora.', destaque: false },
      { texto: 'Você aprende no seu ritmo, com gente de verdade por perto.', destaque: true },
    ],
    texto: 'Nunca treinou? Venha fazer uma aula. Você não precisa saber nada de muay thai.',
    dicaSaco: 'Toque, clique ou arraste o saco para bater.',
    botaoSaco: 'Bater no saco',
    descricaoSaco: 'Saco de pancada de couro preso por corrente, balançando em três dimensões.',
  },

  sobre: {
    selo: 'Quem somos',
    tituloBranco: 'Mais do que uma arte marcial.',
    tituloDestaque: 'Uma academia de verdade.',
    texto:
      'Sacos, aparadores e espaço para treinar em dupla. Quem está começando divide o salão com quem já luta, cada um no seu ritmo. Nossa proposta vai além da técnica: disciplina, saúde e uma comunidade que recebe bem quem chega.',
    numeros: [
      { valor: 180, rotulo: 'alunos treinando' },
      { valor: 9, rotulo: 'anos de portas abertas' },
      { valor: 32, rotulo: 'aulas por semana' },
    ],
    foto: { nome: 'salao', alt: 'Aluno enrolando a bandagem antes do treino' },
    legenda: { titulo: 'Ambiente sério', texto: 'Técnica antes de intensidade, desde a primeira aula' },
  },

  golpes: {
    selo: 'As oito armas',
    titulo: 'A arte das oito armas',
    intro:
      'No muay thai se luta com oito partes do corpo: dois punhos, dois cotovelos, dois joelhos e duas canelas. Escolha uma para ver o que ela faz.',
    armas: [
      {
        id: 'punhos',
        parte: 'Punhos',
        golpe: 'Direto',
        nomeTailandes: 'mat trong',
        texto:
          'O soco em linha reta. O braço estica saindo da guarda e volta pelo mesmo caminho. É um dos primeiros golpes que se aprende e serve para medir a distância.',
      },
      {
        id: 'cotovelos',
        parte: 'Cotovelos',
        golpe: 'Cotovelada horizontal',
        nomeTailandes: 'sok tat',
        texto:
          'O cotovelo corta de lado, na altura do rosto, com o tronco girando junto. Só alcança de muito perto. No treino é praticado em aparadores, com controle.',
      },
      {
        id: 'joelhos',
        parte: 'Joelhos',
        golpe: 'Joelhada reta',
        nomeTailandes: 'khao trong',
        texto:
          'O quadril avança e o joelho entra em linha reta no tronco. É muito usada no clinch, quando os lutadores se seguram pelo pescoço e pelos braços.',
      },
      {
        id: 'canelas',
        parte: 'Canelas',
        golpe: 'Chute circular',
        nomeTailandes: 'te tat',
        texto:
          'O pé de apoio gira, o quadril vira e a perna sobe em arco. Quem acerta é a canela, não o pé. É o chute mais conhecido do muay thai.',
      },
    ],
  },

  modalidades: {
    selo: 'Modalidades',
    titulo: 'Um programa para cada objetivo',
    intro: 'Turmas estruturadas por nível técnico e faixa etária, para treinar com segurança e no seu ritmo.',
    botao: 'Agendar aula nesta turma',
    rotuloPublico: 'Para quem',
    lista: [
      {
        id: 'iniciante',
        nome: 'Iniciante',
        etiqueta: 'Passo inicial recomendado',
        resumo: 'Para quem nunca treinou.',
        descricao:
          'Você aprende a ficar em guarda, a se deslocar e os golpes básicos, sempre no saco e no aparador. Ninguém precisa lutar.',
        publico: 'A partir de 16 anos, sem experiência',
        duracao: '60 minutos',
        levar: 'Roupa leve e água. Na aula experimental emprestamos as luvas.',
        foto: { nome: 'iniciante', foco: '50% 30%', alt: 'Aluna golpeando o aparador em pé de guarda' },
      },
      {
        id: 'avancado',
        nome: 'Avançado',
        etiqueta: 'Combinações e sparring',
        resumo: 'Para quem já domina a base.',
        descricao:
          'Combinações longas, clinch e sparring orientado, com proteção e intensidade combinada antes de começar.',
        publico: 'Alunos liberados pelo professor',
        duracao: '75 minutos',
        levar: 'Luvas, caneleiras, protetor bucal e bandagem.',
        foto: { nome: 'avancado', foco: '50% 40%', alt: 'Dois lutadores em treino de joelhada e chute entre sacos de pancada' },
      },
      {
        id: 'feminino',
        nome: 'Feminino',
        etiqueta: 'Turma só de mulheres',
        resumo: 'Técnica e condicionamento.',
        descricao:
          'Técnica, condicionamento e trabalho em dupla. Recebe iniciantes e alunas experientes na mesma aula.',
        publico: 'Mulheres a partir de 16 anos',
        duracao: '60 minutos',
        levar: 'Roupa leve e água. Na aula experimental emprestamos as luvas.',
        foto: { nome: 'feminino', foco: '50% 25%', alt: 'Aluna em pé de guarda durante o treino' },
      },
      {
        id: 'infantil',
        nome: 'Infantil',
        etiqueta: 'Brincadeira e disciplina',
        resumo: 'Para crianças, dos 7 aos 12 anos.',
        descricao:
          'Coordenação, equilíbrio e respeito ao colega. Os golpes são treinados em aparadores, sem luta entre as crianças.',
        publico: 'De 7 a 12 anos, com um responsável',
        duracao: '45 minutos',
        levar: 'Roupa confortável e água.',
        foto: { nome: 'infantil', foco: '50% 30%', alt: 'Menino de luvas em pé de guarda' },
      },
    ],
  },

  horarios: {
    selo: 'Agenda',
    titulo: 'Horários',
    intro: 'Filtre por turma ou por dia da semana. Toque num horário para agendar uma aula experimental nele.',
    rotuloDia: 'Dia',
    rotuloTurma: 'Turma',
    todos: 'Todos',
    botao: 'Agendar',
    dias: [
      { id: 'seg', nome: 'Segunda' },
      { id: 'ter', nome: 'Terça' },
      { id: 'qua', nome: 'Quarta' },
      { id: 'qui', nome: 'Quinta' },
      { id: 'sex', nome: 'Sexta' },
      { id: 'sab', nome: 'Sábado' },
    ],
    grade: [
      { dia: 'seg', hora: '07:00', turma: 'avancado' },
      { dia: 'seg', hora: '08:00', turma: 'iniciante' },
      { dia: 'seg', hora: '12:00', turma: 'iniciante' },
      { dia: 'seg', hora: '17:30', turma: 'infantil' },
      { dia: 'seg', hora: '19:00', turma: 'iniciante' },
      { dia: 'seg', hora: '20:15', turma: 'avancado' },
      { dia: 'ter', hora: '07:00', turma: 'avancado' },
      { dia: 'ter', hora: '09:00', turma: 'feminino' },
      { dia: 'ter', hora: '18:00', turma: 'feminino' },
      { dia: 'ter', hora: '19:00', turma: 'avancado' },
      { dia: 'ter', hora: '20:15', turma: 'iniciante' },
      { dia: 'qua', hora: '07:00', turma: 'avancado' },
      { dia: 'qua', hora: '08:00', turma: 'iniciante' },
      { dia: 'qua', hora: '12:00', turma: 'iniciante' },
      { dia: 'qua', hora: '17:30', turma: 'infantil' },
      { dia: 'qua', hora: '19:00', turma: 'iniciante' },
      { dia: 'qua', hora: '20:15', turma: 'avancado' },
      { dia: 'qui', hora: '07:00', turma: 'avancado' },
      { dia: 'qui', hora: '09:00', turma: 'feminino' },
      { dia: 'qui', hora: '18:00', turma: 'feminino' },
      { dia: 'qui', hora: '19:00', turma: 'avancado' },
      { dia: 'qui', hora: '20:15', turma: 'iniciante' },
      { dia: 'sex', hora: '07:00', turma: 'avancado' },
      { dia: 'sex', hora: '08:00', turma: 'iniciante' },
      { dia: 'sex', hora: '12:00', turma: 'iniciante' },
      { dia: 'sex', hora: '17:30', turma: 'infantil' },
      { dia: 'sex', hora: '19:00', turma: 'iniciante' },
      { dia: 'sex', hora: '20:15', turma: 'avancado' },
      { dia: 'sab', hora: '09:00', turma: 'iniciante' },
      { dia: 'sab', hora: '10:00', turma: 'infantil' },
      { dia: 'sab', hora: '11:00', turma: 'avancado' },
      { dia: 'sab', hora: '12:00', turma: 'feminino' },
    ],
  },

  equipe: {
    selo: 'Quem ensina',
    titulo: 'Professores',
    intro: 'Três professores, cada um com um foco, sempre presentes no tatame durante as aulas.',
    professores: [
      {
        nome: 'Renato Bastos',
        funcao: 'Fundador e head coach',
        bio: 'Abriu a Ogro Thai há 9 anos. Hoje acompanha de perto a turma avançada e os pré-instrutores.',
        foto: { nome: 'professor-renato', alt: 'Retrato de Renato Bastos, professor da Ogro Thai' },
      },
      {
        nome: 'Juliana Prado',
        funcao: 'Instrutora da turma feminina',
        bio: 'Toca a turma feminina e parte da avançada, com atenção grande a técnica antes de intensidade.',
        foto: { nome: 'professora-juliana', alt: 'Retrato de Juliana Prado, professora da Ogro Thai' },
      },
      {
        nome: 'Diego Hortêncio',
        funcao: 'Instrutor da turma iniciante e infantil',
        bio: 'Primeiro contato de quase todo aluno novo, incluindo as crianças da turma infantil.',
        foto: { nome: 'bandagem', alt: 'Retrato de Diego Hortêncio, professor da Ogro Thai' },
      },
    ],
  },

  estrutura: {
    selo: 'Estrutura',
    titulo: 'Conheça o espaço',
    intro: 'Sacos, tatame e área de aparadores. Arraste para os lados.',
    fotos: [
      { nome: 'saco', alt: 'Aluno golpeando um saco de pancada', legenda: 'Sacos de pancada de couro' },
      { nome: 'avancado', alt: 'Dois lutadores treinando joelhada e chute', legenda: 'Área de sparring supervisionado' },
      { nome: 'bandagem', alt: 'Aluno enrolando a bandagem antes do treino', legenda: 'Vestiário e preparação' },
      { nome: 'feminino', alt: 'Aluna em pé de guarda', legenda: 'Tatame para trabalho técnico' },
      { nome: 'hero', alt: 'Aluno em salto durante um chute', legenda: 'Espaço livre para deslocamento' },
    ],
  },

  planos: {
    selo: 'Planos',
    titulo: 'Três formas de treinar',
    intro: 'Nenhum plano trava o aluno: é só avisar com uma semana de antecedência para trocar ou sair.',
    rotuloDestaque: 'Mais escolhido',
    botao: 'Agendar aula experimental',
    porMes: '/mês',
    lista: [
      {
        id: 'unica',
        nome: 'Turma única',
        preco: 150,
        destaque: false,
        resumo: 'Uma turma fixa na semana, no mesmo horário.',
        inclui: ['Uma turma por semana', 'Troca de turma uma vez por mês', 'Empréstimo de luvas na primeira aula'],
      },
      {
        id: 'livre',
        nome: 'Livre',
        preco: 220,
        destaque: true,
        resumo: 'Todas as turmas, em qualquer horário da semana.',
        inclui: ['Qualquer turma, qualquer dia', 'Prioridade de vaga no sparring', 'Primeira aula experimental incluída'],
      },
      {
        id: 'trimestral',
        nome: 'Trimestral',
        preco: 190,
        destaque: false,
        resumo: 'O mesmo acesso do plano livre, fechando três meses por vez.',
        inclui: ['Qualquer turma, qualquer dia', 'Cobrança a cada 3 meses', 'Primeira aula experimental incluída'],
      },
    ],
  },

  aulaExperimental: {
    selo: 'Aula experimental gratuita',
    titulo: 'Agende sua aula experimental',
    texto: 'Preencha os dados abaixo. Entramos em contato para confirmar o melhor horário.',
    escolhaFeita: 'Você veio de:',
    campos: {
      nome: 'Nome',
      telefone: 'Telefone com WhatsApp',
      turma: 'Turma de interesse',
      horario: 'Melhor horário',
    },
    opcoesHorario: ['Manhã', 'Tarde', 'Noite'],
    semPreferencia: 'Sem preferência',
    botao: 'Quero agendar',
    enviando: 'Enviando...',
    sucesso: {
      titulo: 'Pedido enviado',
      texto: 'Este é um site de demonstração: nada foi enviado de verdade. Numa versão real, a recepção entraria em contato em até um dia útil.',
    },
    erro: {
      titulo: 'Não deu certo',
      texto: 'Falha simulada de envio. Tente novamente.',
      botao: 'Tentar de novo',
    },
    validacao: {
      nome: 'Diga seu nome.',
      telefone: 'Informe um telefone com DDD.',
      turma: 'Escolha uma turma.',
    },
  },

  faq: {
    selo: 'Dúvidas',
    titulo: 'Perguntas frequentes',
    lista: [
      {
        pergunta: 'Preciso saber lutar para começar?',
        resposta: 'Não. A maioria dos alunos nunca treinou antes. A turma iniciante existe exatamente para isso.',
      },
      {
        pergunta: 'Preciso levar equipamento na primeira aula?',
        resposta: 'Não. Emprestamos luvas e bandagem na aula experimental. Depois, recomendamos equipamento próprio por higiene.',
      },
      {
        pergunta: 'Tem idade mínima ou máxima?',
        resposta: 'A turma infantil recebe de 7 a 12 anos. As demais turmas são a partir de 16 anos, sem limite máximo.',
      },
      {
        pergunta: 'Posso trocar de turma depois de matriculado?',
        resposta: 'Sim, avisando a recepção com uma semana de antecedência, conforme o plano escolhido.',
      },
      {
        pergunta: 'Vocês têm estacionamento?',
        resposta: 'Este é um site de demonstração: informações como estacionamento variam por unidade e endereço reais.',
      },
    ],
  },

  mapa: {
    selo: 'Como chegar',
    titulo: 'Onde estamos',
    texto: 'Endereço, telefone e horário de funcionamento. O mapa abaixo é ilustrativo, sem localização real.',
    rotuloEndereco: 'Endereço',
    rotuloTelefone: 'Telefone da recepção',
    rotuloHorario: 'Horário de funcionamento',
    avisoIlustrativo: 'Mapa ilustrativo (sem localização real)',
  },

  rodape: {
    texto: 'Site demonstrativo, feito para mostrar identidade visual, 3D e animações. Sem relação com academias reais.',
  },

  imagens: {
    pasta: '/img/fotos',
    sacoReserva: {
      estreito: '/img/saco-reserva-estreito.webp',
      largo: '/img/saco-reserva-largo.webp',
    },
  },
} as const;
