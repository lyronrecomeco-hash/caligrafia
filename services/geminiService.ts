import { Activity, CategoryType } from "../types";

// Base de dados de variações para geração procedural rica
const ACTIVITY_VARIATIONS = {
  verbs: [
    "Explorando", "Brincando com", "Aventura de", "Desafio de", "Oficina de",
    "Construindo", "Criando", "Descobrindo", "Investigando", "Transformando",
    "Pintando", "Modelando", "Organizando", "Caçando", "Montando"
  ],
  // Contextos que fazem sentido para crianças
  contexts: [
    "na Cozinha", "no Quintal", "na Sala", "com as Mãos", "em Família",
    "no Jardim", "no Quarto", "na Varanda", "no Tapete", "na Mesa",
    "com Música", "em Silêncio", "com Amigos", "com Água", "com Luz"
  ],
  // Materiais seguros e acessíveis
  materials_pool: [
    "Rolos de papel higiênico", "Caixas de ovo", "Fita crepe", 
    "Algodão", "Tintas guache", "Potes plásticos",
    "Folhas secas", "Massinha de modelar", "Giz de cera",
    "Garrafas PET", "Barbante", "Papelão", "Feijões",
    "Macarrão cru", "Areia", "Água", "Esponjas",
    "Tecidos velhos", "Botões grandes", "Pregadores",
    "Colheres de pau", "Bacias", "Lanternas", "Sementes"
  ]
};

// Base de dados estática expandida com conteúdo pedagógico denso
const BASE_ACTIVITIES: Activity[] = [
  // --- JOGOS ONLINE (NOVOS) ---
  {
    id: 'online-1', code: 'ONL-001', category: CategoryType.ONLINE_GAMES,
    title: 'Jogo da Memória: Animais',
    objective: 'Desenvolver a memória visual e concentração de forma interativa.',
    age: '3-8 anos', duration: 'Livre', skill: 'Memória Visual',
    materials: ['Dispositivo Digital'],
    steps: ['Toque nas cartas para virá-las.', 'Encontre os pares de ícones iguais.', 'Tente completar no menor tempo possível.'],
    tips: ['Incentive a criança a dizer o nome do objeto ao encontrar o par.', 'Jogue junto para estimular a competição saudável.'],
    benefits: ['Estímulo cognitivo imediato', 'Reconhecimento de padrões', 'Foco digital saudável'],
    isOnline: true,
    gameType: 'memory'
  },
  {
    id: 'online-2', code: 'ONL-002', category: CategoryType.ONLINE_GAMES,
    title: 'Quiz das Cores e Formas',
    objective: 'Identificar cores, formas e objetos do cotidiano.',
    age: '4-7 anos', duration: '5-10 min', skill: 'Agilidade Mental',
    materials: ['Dispositivo Digital'],
    steps: ['Leia a pergunta que aparece na tela.', 'Observe as três opções de resposta.', 'Selecione a correta antes do tempo acabar (mentalmente).'],
    tips: ['Peça para a criança explicar por que escolheu aquela resposta.', 'Use o erro como oportunidade de aprendizado sobre o objeto.'],
    benefits: ['Associação visual-verbal', 'Tomada de decisão rápida', 'Reforço de vocabulário e categorização'],
    isOnline: true,
    gameType: 'quiz'
  },
  {
    id: 'online-3', code: 'ONL-003', category: CategoryType.ONLINE_GAMES,
    title: 'Laboratório de Matemática',
    objective: 'Introdução lúdica à adição e subtração simples com apoio visual.',
    age: '5-8 anos', duration: '10-15 min', skill: 'Raciocínio Lógico',
    materials: ['Dispositivo Digital'],
    steps: ['Observe a equação apresentada na tela.', 'Conte os objetos auxiliares se precisar de ajuda.', 'Escolha o resultado correto entre as opções.'],
    tips: ['Use dedos ou palitos reais para ajudar na contagem se a criança tiver dificuldade.', 'Celebre cada acerto com entusiasmo.'],
    benefits: ['Matemática básica', 'Autoconfiança em exatas', 'Resolução de problemas'],
    isOnline: true,
    gameType: 'math'
  },
  {
    id: 'online-4', code: 'ONL-004', category: CategoryType.ONLINE_GAMES,
    title: 'Mestre das Formas',
    objective: 'Reconhecimento avançado de formas geométricas e suas propriedades.',
    age: '3-5 anos', duration: 'Livre', skill: 'Percepção Visual',
    materials: ['Dispositivo Digital'],
    steps: ['O jogo pedirá uma forma específica (ex: Quadrado).', 'Identifique qual das opções corresponde ao pedido.', 'Clique para confirmar.'],
    tips: ['Nomeie as formas e conte seus lados (ex: "O triângulo tem 3 pontas").', 'Pergunte a cor da forma selecionada.'],
    benefits: ['Geometria inicial', 'Discriminação visual', 'Atenção aos detalhes'],
    isOnline: true,
    gameType: 'shape'
  },
  {
    id: 'online-5', code: 'ONL-005', category: CategoryType.ONLINE_GAMES,
    title: 'Caçador de Sombras',
    objective: 'Associar objetos complexos às suas silhuetas/sombras.',
    age: '4-6 anos', duration: 'Livre', skill: 'Abstração',
    materials: ['Dispositivo Digital'],
    steps: ['Analise o objeto colorido central.', 'Observe as opções de sombras abaixo.', 'Selecione a sombra que corresponde exatamente ao contorno do objeto.'],
    tips: ['Fale sobre como a sombra é formada pela luz.', 'Observe os detalhes das bordas e contornos.'],
    benefits: ['Pensamento abstrato', 'Análise visual espacial', 'Associação lógica'],
    isOnline: true,
    gameType: 'shadow'
  },
  {
    id: 'online-6', code: 'ONL-006', category: CategoryType.ONLINE_GAMES,
    title: 'Contagem Divertida',
    objective: 'Contagem e associação número-quantidade.',
    age: '3-6 anos', duration: 'Livre', skill: 'Matemática',
    materials: ['Dispositivo Digital'],
    steps: ['Conte quantos itens aparecem na tela (ex: 5 maçãs).', 'Clique no número correspondente no teclado virtual.', 'Avance para desafios com mais itens.'],
    tips: ['Conte em voz alta junto com a criança.', 'Toque em cada item na tela enquanto conta (correspondência um-para-um).'],
    benefits: ['Conceito de quantidade', 'Reconhecimento de grafia numérica', 'Sequência numérica'],
    isOnline: true,
    gameType: 'counting'
  },
  {
    id: 'online-7', code: 'ONL-007', category: CategoryType.ONLINE_GAMES,
    title: 'Detetive de Emoções',
    objective: 'Inteligência emocional e reconhecimento de situações sociais.',
    age: '3-8 anos', duration: 'Livre', skill: 'Socioemocional',
    materials: ['Dispositivo Digital'],
    steps: ['Leia a situação apresentada (ex: "Ganhou um presente").', 'Decida qual emoção corresponde a essa situação (ex: Feliz).', 'Selecione o rosto correto.'],
    tips: ['Peça para a criança imitar a expressão facial.', 'Pergunte "Quando você se sente assim também?".'],
    benefits: ['Empatia e leitura social', 'Vocabulário emocional', 'Expressão facial e corporal'],
    isOnline: true,
    gameType: 'emotion'
  },
  {
    id: 'online-8', code: 'ONL-008', category: CategoryType.ONLINE_GAMES,
    title: 'Desafio da Lógica',
    objective: 'Identificação de padrões e sequências lógicas.',
    age: '5-8 anos', duration: 'Livre', skill: 'Lógica Computacional',
    materials: ['Dispositivo Digital'],
    steps: ['Observe a sequência de itens (Ex: Azul, Vermelho, Azul, ...).', 'Descubra qual é o próximo item para manter o padrão.', 'Complete a sequência corretamente.'],
    tips: ['Fale o nome dos itens em ritmo musical.', 'Tente prever a resposta antes de olhar as opções.'],
    benefits: ['Pensamento computacional', 'Previsão e hipótese', 'Organização mental'],
    isOnline: true,
    gameType: 'logic'
  },
  {
    id: 'online-9', code: 'ONL-009', category: CategoryType.ONLINE_GAMES,
    title: 'Direita ou Esquerda?',
    objective: 'Lateralidade, orientação espacial e reflexo.',
    age: '4-7 anos', duration: 'Livre', skill: 'Espacial',
    materials: ['Dispositivo Digital'],
    steps: ['Veja para onde o objeto ou seta aponta.', 'Clique no botão da direção correspondente rapidamente.', 'O jogo pode ficar mais rápido com o tempo.'],
    tips: ['Amarre uma fitinha na mão direita para ajudar na identificação.', 'Faça movimentos com o corpo para o lado indicado.'],
    benefits: ['Noção espacial corporal', 'Coordenação visomotora', 'Tempo de reação'],
    isOnline: true,
    gameType: 'direction'
  },
  {
    id: 'online-10', code: 'ONL-010', category: CategoryType.ONLINE_GAMES,
    title: 'Comparando Tamanhos',
    objective: 'Comparação de grandezas (Maior/Menor) e percepção de escala.',
    age: '3-5 anos', duration: 'Livre', skill: 'Percepção Matemática',
    materials: ['Dispositivo Digital'],
    steps: ['Leia o comando atentamente (ex: Clique no MAIOR).', 'Compare os tamanhos dos objetos apresentados.', 'Selecione o correto.'],
    tips: ['Use brinquedos reais para comparar tamanhos também.', 'Explique conceitos como "gigante" e "minúsculo".'],
    benefits: ['Conceitos de grandeza e medida', 'Comparação visual', 'Vocabulário de adjetivos'],
    isOnline: true,
    gameType: 'size'
  },
  {
    id: 'online-11', code: 'ONL-011', category: CategoryType.ONLINE_GAMES,
    title: 'Encontre o Intruso',
    objective: 'Categorização, classificação e discriminação visual.',
    age: '4-8 anos', duration: 'Livre', skill: 'Lógica de Conjuntos',
    materials: ['Dispositivo Digital'],
    steps: ['Analise o grupo de objetos apresentados (ex: 3 frutas e 1 carro).', 'Descubra qual item não pertence àquela categoria.', 'Clique no "intruso".'],
    tips: ['Pergunte: "O que os outros têm em comum?".', 'Explique as categorias (alimentos, transportes, animais).'],
    benefits: ['Classificação e conjuntos', 'Pensamento crítico', 'Atenção seletiva'],
    isOnline: true,
    gameType: 'odd_one'
  },
  {
    id: 'online-12', code: 'ONL-012', category: CategoryType.ONLINE_GAMES,
    title: 'Caça-Palavras Clássico',
    objective: 'Desenvolver a leitura, ortografia e percepção visual.',
    age: '6-9 anos', duration: 'Livre', skill: 'Alfabetização e Foco',
    materials: ['Dispositivo Digital'],
    steps: ['Procure as palavras listadas no quadro de letras.', 'Clique na primeira letra e depois na última letra para selecionar.', 'Encontre todas para vencer.'],
    tips: ['As palavras podem estar na horizontal ou vertical.', 'Comece procurando a primeira letra da palavra.'],
    benefits: ['Expansão do vocabulário', 'Melhora na ortografia', 'Concentração sustentada'],
    isOnline: true,
    gameType: 'word_search'
  },

  // --- COORDENAÇÃO MOTORA (ATIVIDADES COMPLETAS) ---
  {
    id: 'mot-1', code: 'MOT-001', category: CategoryType.MOTOR_COORDINATION,
    title: 'O Varal de Cores',
    objective: 'Fortalecer o movimento de pinça (dedo polegar e indicador) essencial para a escrita.',
    age: '3-5 anos', duration: '15-20 min', skill: 'Motricidade Fina',
    materials: ['Barbante ou corda fina', 'Pregadores de roupa (madeira ou plástico)', 'Pedaços de papel colorido, EVA ou tecidos'],
    steps: [
      'Amarre o barbante entre duas cadeiras baixas ou pés de mesa, na altura do peito da criança.', 
      'Corte os papéis ou EVA em formatos geométricos simples.',
      'Demonstre como abrir o pregador usando a ponta dos dedos.',
      'Peça para a criança prender os itens no varal, um a um.', 
      'Desafio Extra: Peça para ela retirar os itens sem rasgar o papel.'
    ],
    tips: [
      'Use pregadores de diferentes pressões (novos e velhos) para variar a força necessária.', 
      'Peça para a criança organizar por cores (ex: "Só os vermelhos agora").',
      'Se estiver muito difícil, segure o papel para ela focar apenas no pregador.'
    ],
    benefits: [
      'Fortalecimento dos músculos da mão para segurar o lápis.',
      'Coordenação olho-mão.',
      'Noção de sequência e organização espacial.',
      'Desenvolvimento da autonomia em tarefas de vida prática.'
    ]
  },
  {
    id: 'mot-2', code: 'MOT-002', category: CategoryType.MOTOR_COORDINATION,
    title: 'Circuito de Almofadas (A Lava)',
    objective: 'Trabalhar equilíbrio dinâmico, planejamento motor e força muscular global.',
    age: '3-6 anos', duration: '20-30 min', skill: 'Motricidade Grossa',
    materials: ['Almofadas diversas', 'Travesseiros', 'Cobertores dobrados', 'Sofá ou cadeiras (apoio)'],
    steps: [
      'Crie uma história: O chão virou lava quente e não podemos pisar nele!',
      'Espalhe almofadas no chão criando um caminho com distâncias variadas.',
      'A criança deve pular de uma "ilha" (almofada) para outra sem tocar o chão.',
      'Inclua desafios: Pular com um pé só, pular rodando, ou carregar um urso de pelúcia durante o trajeto.',
      'Se cair na lava, deve voltar ao início (ou fazer uma "tarefa" engraçada para voltar).'
    ],
    tips: [
      'Aumente a distância entre as almofadas conforme a confiança da criança aumenta.',
      'Coloque superfícies instáveis (travesseiros fofos) e estáveis (livros grossos) para variar o estímulo sensorial.',
      'Toque uma música agitada para dar ritmo ao circuito.'
    ],
    benefits: [
      'Melhora do equilíbrio e sistema vestibular.',
      'Desenvolvimento da propriocepção (noção do corpo no espaço).',
      'Planejamento de movimento e tomada de decisão motora.',
      'Gasto de energia saudável em ambientes internos.'
    ]
  },

  // --- BÔNUS: EDUCAÇÃO EM CASA ---
  {
    id: 'bonus-1', code: 'BNS-001', category: CategoryType.BONUS_HOME_EDUCATION,
    title: 'Matemática na Cozinha: O Bolo Lógico',
    objective: 'Introduzir conceitos matemáticos de medida, quantidade e transformação no cotidiano.',
    age: '5-8 anos', duration: '30-45 min', skill: 'Matemática Aplicada',
    materials: ['Receita simples (bolo, biscoito)', 'Ingredientes da receita', 'Copos medidores', 'Colheres de medida', 'Tigela'],
    steps: [
      'Escolha uma receita e leia os ingredientes em voz alta com a criança.',
      'Peça para a criança medir os ingredientes. Ex: "Precisamos de 2 xícaras cheias".',
      'Discuta frações visualmente: Mostre o copo meio cheio e o copo cheio.',
      'Conte os ovos antes de quebrar e depois conte as cascas.',
      'Marque o tempo no relógio quando colocar no forno e peça para ela calcular quando ficará pronto.'
    ],
    tips: [
      'Deixe a criança quebrar os ovos (excelente para controle de força motora).',
      'Permita que ela misture a massa (força de braço e ombro).',
      'Explique que o calor transforma a massa líquida em bolo sólido (ciência).'
    ],
    benefits: [
      'Compreensão prática de unidades de medida (ml, gramas, xícaras).',
      'Fortalecimento do vínculo familiar e memória afetiva.',
      'Noções de química (mistura e transformação de estados).',
      'Desenvolvimento da paciência e seguimento de instruções.'
    ]
  }
];

// Gerador de catálogo robusto para criar 400+ atividades únicas
const generateFullCatalog = (): Activity[] => {
  const fullList: Activity[] = [...BASE_ACTIVITIES];
  
  const categories = [
    { type: CategoryType.MOTOR_COORDINATION, count: 90, prefix: 'MOT', baseIndex: 11 },
    { type: CategoryType.SENSORY_STIMULATION, count: 70, prefix: 'SEN', baseIndex: 11 },
    { type: CategoryType.COGNITIVE_DEVELOPMENT, count: 70, prefix: 'COG', baseIndex: 11 },
    { type: CategoryType.CREATIVITY_EXPRESSION, count: 40, prefix: 'CRI', baseIndex: 11 },
    { type: CategoryType.INTERACTIVE_GAMES, count: 30, prefix: 'GAM', baseIndex: 11 },
    { type: CategoryType.BONUS_HOME_EDUCATION, count: 100, prefix: 'BNS', baseIndex: 13 },
  ];

  // Bancos de dados de conteúdo para preenchimento inteligente
  const tipsPool = [
    "Observe se a criança demonstra frustração e ofereça ajuda parcial.",
    "Adapte a altura ou tamanho dos materiais para a ergonomia da criança.",
    "O processo é mais importante que o resultado final estético.",
    "Use este momento para desconectar das telas e fazer contato visual.",
    "Pergunte 'O que você achou?' ao final para estimular a oratória.",
    "Repita a atividade em dias diferentes para observar a evolução.",
    "Convide irmãos ou amigos para tornar a atividade colaborativa."
  ];

  const benefitsPool = [
    "Desenvolvimento de novas conexões neurais (sinapses).",
    "Aumento da autoestima através da conquista de pequenas tarefas.",
    "Redução de ansiedade e regulação emocional.",
    "Aumento da capacidade de resolução de problemas complexos.",
    "Estímulo à criatividade e pensamento divergente.",
    "Melhora na capacidade de foco sustentado (atenção concentrada).",
    "Refinamento dos sentidos sensoriais."
  ];

  categories.forEach(cat => {
    const existingCount = fullList.filter(a => a.category === cat.type).length;
    const needed = cat.count - existingCount;
    
    const baseTemplate = BASE_ACTIVITIES.find(a => a.category === cat.type) || BASE_ACTIVITIES[11];

    for (let i = 0; i < needed; i++) {
      // Geração Procedural de Títulos e Conteúdo
      const verb = ACTIVITY_VARIATIONS.verbs[i % ACTIVITY_VARIATIONS.verbs.length];
      const context = ACTIVITY_VARIATIONS.contexts[i % ACTIVITY_VARIATIONS.contexts.length];
      const material = ACTIVITY_VARIATIONS.materials_pool[i % ACTIVITY_VARIATIONS.materials_pool.length];
      
      const newTitle = `${verb} ${context} com ${material}`;
      
      fullList.push({
        id: `${cat.prefix.toLowerCase()}-${existingCount + i + 100}`,
        code: `${cat.prefix}-${String(existingCount + i + 1).padStart(3, '0')}`,
        category: cat.type,
        title: newTitle,
        objective: `Desenvolver habilidades de ${cat.type.toLowerCase().split(':')[0]} através da exploração de ${material.toLowerCase()}.`,
        age: baseTemplate.age,
        duration: baseTemplate.duration,
        skill: baseTemplate.skill,
        materials: [material, "Papel e Lápis", "Entusiasmo"],
        steps: [
          `Prepare o ambiente colocando o ${material.toLowerCase()} ao alcance da criança.`,
          `Desafie a criança a explorar o objeto de formas não convencionais.`,
          `Crie uma meta simples: "Vamos construir algo?" ou "Vamos organizar isso?".`,
          `Finalize pedindo para a criança explicar o que ela criou ou aprendeu.`
        ],
        tips: [tipsPool[i % tipsPool.length], "Sempre supervisione a atividade."],
        benefits: [benefitsPool[i % benefitsPool.length], "Estímulo à autonomia."],
        isOnline: false
      });
    }
  });

  return fullList;
};

export const getStaticActivities = async (): Promise<Activity[]> => {
  return new Promise((resolve) => {
    // Simula um loading mais realista para dar peso ao app
    setTimeout(() => {
      resolve(generateFullCatalog());
    }, 600);
  });
};