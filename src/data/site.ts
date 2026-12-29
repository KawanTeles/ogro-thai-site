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
    endereco: 'Rua Exemplo, 000, Bairro Exemplo',
    instagram: '@ogrothai (exemplo)',
    horario: ['Segunda a sexta, 07h às 22h', 'Sábado, 09h às 13h'],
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
      { texto: 'Aprenda Muay Thai do zero.', destaque: false },
      { texto: 'No seu ritmo.', destaque: true },
    ],
    texto: 'Turma para iniciantes todos os dias, sempre com um professor por perto.',
    dicaSaco: 'Toque, clique ou arraste o saco para bater.',
    botaoSaco: 'Bater no saco',
    descricaoSaco: 'Saco de pancada de couro preso por corrente, balançando em três dimensões.',
  },

  sobre: {
    selo: 'Quem somos',
    tituloBranco: 'Disciplina, técnica',
    tituloDestaque: 'e uma comunidade de verdade.',
    texto:
      'Sacos, aparadores e espaço para treinar em dupla. Quem está começando divide o salão com quem já luta, cada um no seu ritmo.',
    numeros: [
      { valor: 180, rotulo: 'alunos treinando' },
      { valor: 9, rotulo: 'anos de portas abertas' },
      { valor: 32, rotulo: 'aulas por semana' },
    ],
    foto: { nome: 'salao', alt: 'Aluno enrolando a bandagem antes do treino' },
    legenda: { titulo: 'Ambiente sério', texto: 'Técnica antes de intensidade, desde o primeiro dia' },
  },

  modalidades: {
    selo: 'Modalidades',
    titulo: 'Um programa para cada objetivo',
    intro: 'Turmas por nível técnico e faixa etária, treinando com segurança.',
    botao: 'Agendar',
    rotuloPublico: 'Para quem',
    lista: [
      {
        id: 'iniciante',
        nome: 'Iniciante',
        etiqueta: 'Passo inicial',
        resumo: 'Para quem nunca treinou.',
        descricao: 'Guarda, deslocamento e golpes básicos, no saco e no aparador.',
        publico: 'A partir de 16 anos, sem experiência',
        duracao: '60 minutos',
        levar: 'Roupa leve e água. Luvas emprestadas na primeira aula.',
        foto: { nome: 'iniciante', foco: '50% 30%', alt: 'Aluna golpeando o aparador em pé de guarda' },
      },
      {
        id: 'avancado',
        nome: 'Avançado',
        etiqueta: 'Sparring',
        resumo: 'Para quem já domina a base.',
        descricao: 'Combinações longas, clinch e sparring orientado pelo professor.',
        publico: 'Alunos liberados pelo professor',
        duracao: '75 minutos',
        levar: 'Luvas, caneleiras, protetor bucal e bandagem.',
        foto: { nome: 'avancado', foco: '50% 40%', alt: 'Dois lutadores em treino de joelhada e chute entre sacos de pancada' },
      },
      {
        id: 'feminino',
        nome: 'Feminino',
        etiqueta: 'Só mulheres',
        resumo: 'Técnica e condicionamento.',
        descricao: 'Turma só de mulheres, iniciantes e experientes juntas.',
        publico: 'Mulheres a partir de 16 anos',
        duracao: '60 minutos',
        levar: 'Roupa leve e água. Luvas emprestadas na primeira aula.',
        foto: { nome: 'feminino', foco: '50% 25%', alt: 'Aluna em pé de guarda durante o treino' },
      },
      {
        id: 'infantil',
        nome: 'Infantil',
        etiqueta: 'Crianças',
        resumo: 'Dos 7 aos 12 anos.',
        descricao: 'Coordenação e disciplina em aparadores, sem luta entre colegas.',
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
    intro: 'Escolha o dia e toque num horário para agendar.',
    rotuloDia: 'Dia',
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
    intro: 'Sempre presentes no tatame durante as aulas.',
    professores: [
      {
        nome: 'Renato Bastos',
        funcao: 'Fundador e head coach',
        bio: 'Acompanha de perto a turma avançada e os pré-instrutores.',
        foto: { nome: 'professor-renato', alt: 'Retrato de Renato Bastos, professor da Ogro Thai' },
      },
      {
        nome: 'Juliana Prado',
        funcao: 'Instrutora da turma feminina',
        bio: 'Técnica antes de intensidade, para iniciantes e avançadas.',
        foto: { nome: 'professora-juliana', alt: 'Retrato de Juliana Prado, professora da Ogro Thai' },
      },
      {
        nome: 'Diego Hortêncio',
        funcao: 'Instrutor da turma iniciante e infantil',
        bio: 'Primeiro contato de quase todo aluno novo.',
        foto: { nome: 'professor-diego', foco: '50% 22%', alt: 'Retrato de Diego Hortêncio, professor da Ogro Thai' },
      },
    ],
  },

  estrutura: {
    selo: 'Estrutura',
    titulo: 'Conheça o espaço',
    intro: 'Sacos, tatame e área de aparadores.',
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
    intro: 'Troque ou saia avisando uma semana antes.',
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
    texto: 'Endereço, telefone e horário de funcionamento.',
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
