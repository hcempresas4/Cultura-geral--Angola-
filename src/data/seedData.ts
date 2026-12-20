import {
  AchievementDefinition,
  Category,
  DatabasePayload,
  EbookItem,
  Question,
  StudyModule,
  UserState,
} from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-historia',
    name: 'História de Angola',
    slug: 'historia',
    description: 'Reinos pré-coloniais, luta de libertação, independência e marcos contemporâneos.',
    iconName: 'Landmark',
    accentColor: 'navy',
    order: 1,
  },
  {
    id: 'cat-geografia',
    name: 'Geografia e Território',
    slug: 'geografia',
    description: 'Fronteiras, bacias hidrográficas, relevo, clima e organização territorial.',
    iconName: 'MapPin',
    accentColor: 'emerald',
    order: 2,
  },
  {
    id: 'cat-constituicao',
    name: 'Constituição e Direito Público',
    slug: 'constituicao',
    description: 'Princípios fundamentais, órgãos de soberania, direitos e administração pública.',
    iconName: 'Scale',
    accentColor: 'navy',
    order: 3,
  },
  {
    id: 'cat-economia',
    name: 'Economia e Recursos',
    slug: 'economia',
    description: 'Moeda nacional, sistema financeiro, sectores produtivos e diversificação económica.',
    iconName: 'TrendingUp',
    accentColor: 'emerald',
    order: 4,
  },
  {
    id: 'cat-cultura',
    name: 'Cultura, Artes e Línguas',
    slug: 'cultura',
    description: 'Línguas nacionais, literatura angolana, música, património e tradições.',
    iconName: 'Music',
    accentColor: 'navy',
    order: 5,
  },
  {
    id: 'cat-administracao',
    name: 'Instituições e Sociedade',
    slug: 'administracao',
    description: 'Estado angolano, função pública, símbolos nacionais e organização institucional.',
    iconName: 'Building2',
    accentColor: 'emerald',
    order: 6,
  },
];

export const INITIAL_QUESTIONS: Question[] = [
  // História de Angola
  {
    id: 'q-hist-1',
    categoryId: 'cat-historia',
    prompt: 'Em que data foi proclamada a Independência Nacional da República de Angola?',
    options: [
      '4 de Fevereiro de 1961',
      '11 de Novembro de 1975',
      '15 de Janeiro de 1975',
      '4 de Abril de 2002',
    ],
    correctIndex: 1,
    explanation:
      'A Independência de Angola foi proclamada a 11 de Novembro de 1975, em Luanda, pelo primeiro Presidente da República, António Agostinho Neto.',
    difficulty: 'basico',
    source: 'Portal Oficial do Governo de Angola (governo.gov.ao) — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-hist-2',
    categoryId: 'cat-historia',
    prompt: 'Que data marca o Dia da Paz e Reconciliação Nacional em Angola?',
    options: [
      '4 de Abril de 2002',
      '11 de Novembro de 1975',
      '17 de Setembro de 1979',
      '22 de Fevereiro de 2002',
    ],
    correctIndex: 0,
    explanation:
      'A 4 de Abril de 2002 foi assinado o Memorando de Entendimento do Luena, pondo termo ao conflito armado e instituindo o Dia da Paz e Reconciliação Nacional.',
    difficulty: 'basico',
    source: 'Lei dos Feriados Nacionais de Angola — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-hist-3',
    categoryId: 'cat-historia',
    prompt: 'Qual antiga capital do Reino do Kongo foi inscrita como Património Mundial da UNESCO em 2017?',
    options: ['Dundo', 'Mbanza Kongo', 'Saurimo', 'Caxito'],
    correctIndex: 1,
    explanation:
      'Os vestígios de Mbanza Kongo, capital política e espiritual do antigo Reino do Kongo, na província do Zaire, foram inscritos na lista do Património Mundial da UNESCO em Julho de 2017.',
    difficulty: 'intermedio',
    source: 'UNESCO World Heritage Centre / Ministério da Cultura — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-hist-4',
    categoryId: 'cat-historia',
    prompt: 'Quem foi o primeiro Presidente da República de Angola?',
    options: [
      'José Eduardo dos Santos',
      'António Agostinho Neto',
      'Holden Roberto',
      'Jonas Savimbi',
    ],
    correctIndex: 1,
    explanation:
      'António Agostinho Neto, médico, poeta e líder nacionalista, assumiu funções como primeiro Presidente da República após a proclamação da Independência em 1975.',
    difficulty: 'basico',
    source: 'Assembleia Nacional / Biografia Oficial — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },

  // Geografia e Território
  {
    id: 'q-geo-1',
    categoryId: 'cat-geografia',
    prompt: 'Qual é o ponto de maior altitude do território angolano?',
    options: ['Serra da Leba', 'Morro do Môco', 'Pedras Negras de Pungo Andongo', 'Monte Mavinga'],
    correctIndex: 1,
    explanation:
      'O Morro do Môco, situado na província do Huambo, é o ponto mais elevado de Angola, atingindo cerca de 2.620 metros de altitude.',
    difficulty: 'basico',
    source: 'Instituto Geográfico e Cadastral de Angola (IGCA) — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-geo-2',
    categoryId: 'cat-geografia',
    prompt: 'Com que países Angola faz fronteira terrestre a Norte, Leste e Sul?',
    options: [
      'Gabão, Zâmbia, Botsuana e África do Sul',
      'República do Congo, República Democrática do Congo, Zâmbia e Namíbia',
      'Camarões, República Democrática do Congo, Maláui e Namíbia',
      'República do Congo, Tanzânia, Zâmbia e Zimbabué',
    ],
    correctIndex: 1,
    explanation:
      'Angola faz fronteira com a República do Congo e a República Democrática do Congo (norte/nordeste), a Zâmbia (leste) e a Namíbia (sul), sendo banhada a oeste pelo Oceano Atlântico.',
    difficulty: 'basico',
    source: 'Portal Oficial do Governo de Angola — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-geo-3',
    categoryId: 'cat-geografia',
    prompt: 'Qual província angolana constitui um enclave geográfico separado do restante território nacional?',
    options: ['Zaire', 'Cabinda', 'Uíge', 'Cunene'],
    correctIndex: 1,
    explanation:
      'A província de Cabinda localiza-se a norte da foz do rio Congo, estando separada do restante território continental angolano por uma faixa da República Democrática do Congo.',
    difficulty: 'basico',
    source: 'Divisão Político-Administrativa de Angola — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-geo-4',
    categoryId: 'cat-geografia',
    prompt: 'Qual é o maior rio que nasce no Planalto Central angolano (Bié) e desagua no Oceano Atlântico a sul de Luanda?',
    options: ['Rio Cunene', 'Rio Kwanza (Cuanza)', 'Rio Cubango', 'Rio Cassai'],
    correctIndex: 1,
    explanation:
      'O Rio Kwanza (Cuanza) nasce na província do Bié, percorre cerca de 960 km em território nacional e desagua no Oceano Atlântico, dando também nome à moeda angolana.',
    difficulty: 'intermedio',
    source: 'Atlas Geográfico Escolar de Angola — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },

  // Constituição e Direito Público
  {
    id: 'q-const-1',
    categoryId: 'cat-constituicao',
    prompt: 'Em que ano foi aprovada e promulgada a atual Constituição da República de Angola?',
    options: ['1992', '2002', '2010', '2017'],
    correctIndex: 2,
    explanation:
      'A atual Constituição da República de Angola foi aprovada pela Assembleia Nacional em Janeiro de 2010 e promulgada a 5 de Fevereiro de 2010.',
    difficulty: 'basico',
    source: 'Constituição da República de Angola (2010) — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-const-2',
    categoryId: 'cat-constituicao',
    prompt: 'Segundo o Artigo 19.º da Constituição da República de Angola, qual é a língua oficial do país?',
    options: [
      'Apenas as línguas nacionais regionais',
      'O Português',
      'O Português e o Francês em igualdade',
      'O Umbundu e o Kimbundu exclusivamente',
    ],
    correctIndex: 1,
    explanation:
      'O Artigo 19.º da CRA estabelece que a língua oficial da República de Angola é o Português, devendo o Estado valorizar e promover o estudo, o ensino e a utilização das demais línguas de Angola.',
    difficulty: 'basico',
    source: 'Constituição da República de Angola, Artigo 19.º — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-const-3',
    categoryId: 'cat-constituicao',
    prompt: 'De acordo com a Constituição de 2010, quais são os órgãos de soberania da República de Angola?',
    options: [
      'Presidente da República, Assembleia Nacional e Tribunais',
      'Conselho de Ministros, Governadores Provinciais e Municípios',
      'Assembleia Nacional, Provedoria de Justiça e BNA',
      'Presidente da República, Primeiro-Ministro e Senado',
    ],
    correctIndex: 0,
    explanation:
      'Nos termos do Artigo 105.º da Constituição da República de Angola, são órgãos de soberania o Presidente da República, a Assembleia Nacional e os Tribunais.',
    difficulty: 'intermedio',
    source: 'Constituição da República de Angola, Artigo 105.º — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-const-4',
    categoryId: 'cat-constituicao',
    prompt: 'Qual tribunal tem competência específica para administrar a justiça em matérias de natureza jurídico-constitucional em Angola?',
    options: [
      'Tribunal de Contas',
      'Tribunal Supremo',
      'Tribunal Constitucional',
      'Supremo Tribunal Militar',
    ],
    correctIndex: 2,
    explanation:
      'O Tribunal Constitucional é o órgão ao qual compete, em geral, administrar a justiça em matérias de natureza jurídico-constitucional, incluindo a fiscalização da constitucionalidade das leis (Artigo 180.º da CRA).',
    difficulty: 'intermedio',
    source: 'Constituição da República de Angola, Artigo 180.º — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },

  // Economia e Recursos
  {
    id: 'q-econ-1',
    categoryId: 'cat-economia',
    prompt: 'Qual é a moeda oficial da República de Angola e o seu código internacional ISO?',
    options: ['Escudo Angolano (ANG)', 'Kwanza (AOA)', 'Dólar Angolano (AOD)', 'Metical (MZN)'],
    correctIndex: 1,
    explanation:
      'A moeda oficial de Angola é o Kwanza, cujo código ISO 4217 é AOA, emitida e regulada pelo Banco Nacional de Angola.',
    difficulty: 'basico',
    source: 'Banco Nacional de Angola (bna.ao) — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-econ-2',
    categoryId: 'cat-economia',
    prompt: 'Qual instituição exerce as funções de Banco Central da República de Angola?',
    options: [
      'Banco de Poupança e Crédito (BPC)',
      'Banco Nacional de Angola (BNA)',
      'Banco de Desenvolvimento de Angola (BDA)',
      'Comissão do Mercado de Capitais (CMC)',
    ],
    correctIndex: 1,
    explanation:
      'O Banco Nacional de Angola (BNA) é o banco central do país, responsável pela política monetária, emissão de moeda e supervisão do sistema financeiro.',
    difficulty: 'basico',
    source: 'Lei do Banco Nacional de Angola — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-econ-3',
    categoryId: 'cat-economia',
    prompt: 'Historicamente, quais são os dois principais produtos minerais e energéticos de exportação de Angola?',
    options: [
      'Carvão e Cobre',
      'Petróleo bruto e Diamantes',
      'Ouro e Estanho',
      'Bauxite e Urânio',
    ],
    correctIndex: 1,
    explanation:
      'A economia angolana tem tido no petróleo bruto e nos diamantes as suas principais fontes de receitas de exportação, acompanhadas de políticas de diversificação para a agricultura, indústria e turismo.',
    difficulty: 'basico',
    source: 'Ministério das Finanças / Relatórios Económicos — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-econ-4',
    categoryId: 'cat-economia',
    prompt: 'Qual corredor ferroviário liga o Porto do Lobito, no Atlântico, à região mineira da República Democrática do Congo e à Zâmbia?',
    options: [
      'Caminho de Ferro de Luanda',
      'Caminho de Ferro de Moçâmedes',
      'Caminho de Ferro de Benguela (Corredor do Lobito)',
      'Corredor do Cunene',
    ],
    correctIndex: 2,
    explanation:
      'O Caminho de Ferro de Benguela (CFB), peça central do Corredor do Lobito, estende-se desde o Porto do Lobito até ao Luau, ligando o interior centro-africano ao Oceano Atlântico.',
    difficulty: 'intermedio',
    source: 'Ministério dos Transportes de Angola — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },

  // Cultura, Artes e Línguas
  {
    id: 'q-cult-1',
    categoryId: 'cat-cultura',
    prompt: 'De quem é a autoria da célebre obra poética "Sagrada Esperança"?',
    options: ['Pepetela', 'António Agostinho Neto', 'Luandino Vieira', 'Viriato da Cruz'],
    correctIndex: 1,
    explanation:
      'A coletânea de poemas "Sagrada Esperança" é da autoria de António Agostinho Neto, uma das obras fundamentais da literatura angolana do século XX.',
    difficulty: 'basico',
    source: 'União dos Escritores Angolanos — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-cult-2',
    categoryId: 'cat-cultura',
    prompt: 'Qual escritor angolano venceu o Prémio Camões em 1997, autor de obras como "Mayombe" e "A Geração da Utopia"?',
    options: ['Ondjaki', 'Pepetela (Artur Pestana)', 'Sousa Jamba', 'Manuel Rui'],
    correctIndex: 1,
    explanation:
      'Pepetela (pseudónimo de Artur Carlos Maurício Pestana dos Santos) recebeu o Prémio Camões em 1997 pelo conjunto da sua obra literária.',
    difficulty: 'intermedio',
    source: 'Prémio Camões / Literatura Angolana — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-cult-3',
    categoryId: 'cat-cultura',
    prompt: 'Qual género musical e dança tradicional angolana originou-se em Luanda e influenciou diretamente o surgimento da Kizomba?',
    options: ['Fado', 'Semba', 'Morna', 'Marrabenta'],
    correctIndex: 1,
    explanation:
      'O Semba é um género musical e dança tradicional angolana com raízes profundas em Luanda, tendo desempenhado papel central na música urbana angolana e na origem da Kizomba.',
    difficulty: 'basico',
    source: 'Ministério da Cultura e Turismo de Angola — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-cult-4',
    categoryId: 'cat-cultura',
    prompt: 'Qual das seguintes opções lista apenas línguas nacionais faladas em Angola?',
    options: [
      'Umbundu, Kimbundu, Kikongo e Chokwe',
      'Suaíli, Zulu, Iorubá e Wolof',
      'Umbundu, Crioulo Cabo-Verdiano e Tsonga',
      'Kimbundu, Xhosa e Amárico',
    ],
    correctIndex: 0,
    explanation:
      'Umbundu, Kimbundu, Kikongo e Chokwe estão entre as principais línguas nacionais angolanas de origem bantu, ao lado do Nganguela, Kwanyama/Oshiwambo e outras.',
    difficulty: 'basico',
    source: 'Instituto Nacional de Línguas — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },

  // Instituições e Sociedade
  {
    id: 'q-adm-1',
    categoryId: 'cat-administracao',
    prompt: 'Quais são os Símbolos Nacionais consagrados na Constituição da República de Angola?',
    options: [
      'Bandeira Nacional, Insígnia Nacional e Hino Nacional',
      'Bandeira Nacional, Moeda Nacional e Constituição',
      'Passaporte Nacional, Selo Branco e Hino Nacional',
      'Insígnia Nacional, Palácio Presidencial e Bandeira',
    ],
    correctIndex: 0,
    explanation:
      'O Artigo 18.º da Constituição da República de Angola define como Símbolos Nacionais a Bandeira Nacional, a Insígnia Nacional e o Hino Nacional ("Angola Avante!").',
    difficulty: 'basico',
    source: 'Constituição da República de Angola, Artigo 18.º — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-adm-2',
    categoryId: 'cat-administracao',
    prompt: 'Qual é o nome oficial do Hino Nacional da República de Angola?',
    options: ['Terra Livre', 'Angola Avante!', 'Hino da Liberdade', 'Pátria Unida'],
    correctIndex: 1,
    explanation:
      'O Hino Nacional intitula-se "Angola Avante!", com letra de Manuel Rui Monteiro e música de Rui Alberto Vieira Dias Mingas.',
    difficulty: 'basico',
    source: 'Constituição da República de Angola, Anexo III — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-adm-3',
    categoryId: 'cat-administracao',
    prompt: 'Qual órgão é responsável pela fiscalização das contas públicas e da legalidade da execução orçamental do Estado em Angola?',
    options: [
      'Banco Nacional de Angola',
      'Tribunal de Contas',
      'Provedoria de Justiça',
      'Comissão Nacional Eleitoral',
    ],
    correctIndex: 1,
    explanation:
      'O Tribunal de Contas é o órgão supremo de fiscalização da legalidade das finanças públicas e de julgamento das contas sujeitas à sua jurisdição.',
    difficulty: 'intermedio',
    source: 'Constituição da República de Angola, Artigo 182.º — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'q-adm-4',
    categoryId: 'cat-administracao',
    prompt: 'No âmbito da Administração Pública angolana, qual princípio exige que os órgãos administrativos atuem exclusivamente com base na lei?',
    options: [
      'Princípio da discricionariedade absoluta',
      'Princípio da legalidade',
      'Princípio da informalidade total',
      'Princípio da autonomia privada',
    ],
    correctIndex: 1,
    explanation:
      'O Princípio da Legalidade (consagrado no Artigo 198.º da CRA e nas normas do Procedimento Administrativo) determina que a Administração Pública atua subordinada à Constituição e à lei.',
    difficulty: 'intermedio',
    source: 'Constituição da República de Angola, Artigo 198.º — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    createdAt: '2026-12-18T08:00:00.000Z',
    updatedAt: '2026-12-18T08:00:00.000Z',
  },
];

export const INITIAL_STUDY_MODULES: StudyModule[] = [
  {
    id: 'mod-historia',
    categoryId: 'cat-historia',
    title: 'Síntese Histórica: Dos Reinos Antigos à Paz Nacional',
    summary:
      'Visão panorâmica dos principais marcos históricos cobrados em concursos públicos, da herança dos reinos pré-coloniais à consolidação da paz em 2002.',
    estimatedMinutes: 6,
    sections: [
      {
        id: 'sec-hist-1',
        heading: '1. Herança dos Reinos Pré-Coloniais',
        content:
          'Antes da presença europeia, o território hoje correspondente a Angola albergava estruturas políticas organizadas, com destaque para o Reino do Kongo (cuja antiga capital, Mbanza Kongo, foi reconhecida pela UNESCO em 2017), o Reino do Ndongo, o Reino da Matamba e os reinos do Planalto Central e da Lunda.',
        keyPoints: [
          'Mbanza Kongo: centro político e espiritual do Reino do Kongo, Património Mundial da UNESCO (2017).',
          'Rainha Njinga Mbandi: figura central da resistência do Ndongo e da Matamba no século XVII.',
        ],
      },
      {
        id: 'sec-hist-2',
        heading: '2. Luta de Libertação, Independência e Paz',
        content:
          'A luta pela autodeterminação intensificou-se a partir de 1961 e culminou nos Acordos do Alvor (Janeiro de 1975) e na proclamação da Independência a 11 de Novembro de 1975, sob liderança do primeiro Presidente, António Agostinho Neto. Após décadas de conflito, a paz definitiva foi selada a 4 de Abril de 2002.',
        keyPoints: [
          '11 de Novembro de 1975: Proclamação da Independência Nacional.',
          '4 de Abril de 2002: Assinatura do Memorando do Luena — Dia da Paz e Reconciliação Nacional.',
        ],
      },
    ],
    examTip:
      'Em exames de concurso público, memorize a cronologia exata das datas nacionais (4 de Fevereiro, 11 de Novembro de 1975, 4 de Abril de 2002) e o seu significado institucional.',
    source: 'Portal do Governo de Angola / UNESCO — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
  },
  {
    id: 'mod-geografia',
    categoryId: 'cat-geografia',
    title: 'Território, Hidrografia e Divisão Político-Administrativa',
    summary:
      'Características físicas essenciais de Angola, países vizinhos, pontos extremos e atualização normativa sobre a organização territorial.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'sec-geo-1',
        heading: '1. Localização e Fronteiras',
        content:
          'Situada na costa ocidental da África Austral, Angola ocupa cerca de 1.246.700 km². Faz fronteira terrestre a norte e nordeste com a República do Congo e a República Democrática do Congo, a leste com a Zâmbia e a sul com a Namíbia, sendo banhada a oeste pelo Oceano Atlântico.',
        keyPoints: [
          'Enclave de Cabinda: província a norte do rio Congo.',
          'Ponto mais alto: Morro do Môco (Huambo, ~2.620 m).',
          'Maior rio nacional até ao Atlântico: Rio Kwanza (Cuanza).',
        ],
      },
      {
        id: 'sec-geo-2',
        heading: '2. Atualização da Divisão Político-Administrativa',
        content:
          'Nos termos da Lei n.º 14/24 (Nova Divisão Político-Administrativa), aprovada em 2024 com entrada em vigor gradual a partir de 2025, Angola passou de 18 para 21 províncias (incluindo Icolo e Bengo, Moxico Leste e Cuando). Confirme sempre no edital do seu concurso se a referência exigida já aplica o novo mapa de 21 províncias.',
        keyPoints: [
          'Referência anterior clássica: 18 províncias.',
          'Lei n.º 14/24 (DPA atual): 21 províncias (Icolo e Bengo, Moxico Leste e Cuando).',
        ],
      },
    ],
    examTip:
      'Atenção redobrada em concursos recentes: verifique a legislação citada no programa oficial quanto às províncias (18 vs 21 com a Lei n.º 14/24).',
    source: 'IGCA / Lei n.º 14/24 (Diário da República) — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
  },
  {
    id: 'mod-constituicao',
    categoryId: 'cat-constituicao',
    title: 'Fundamentos da Constituição da República de Angola (2010)',
    summary:
      'Estrutura do Estado, língua oficial, símbolos nacionais, órgãos de soberania e sistema de fiscalização constitucional.',
    estimatedMinutes: 7,
    sections: [
      {
        id: 'sec-const-1',
        heading: '1. Princípios Fundamentais e Símbolos',
        content:
          'A Constituição da República de Angola (CRA), promulgada a 5 de Fevereiro de 2010, define Angola como uma República soberana e independente, baseada na dignidade da pessoa humana e na vontade do povo angolano. O Português é a língua oficial (Art. 19.º), e o Estado valoriza as línguas nacionais.',
        keyPoints: [
          'Art. 1.º e 2.º: Estado Democrático de Direito, unitário e indivisível.',
          'Art. 18.º: Bandeira Nacional, Insígnia Nacional e Hino Nacional ("Angola Avante!").',
        ],
      },
      {
        id: 'sec-const-2',
        heading: '2. Órgãos de Soberania',
        content:
          'Conforme o Artigo 105.º, os órgãos de soberania são o Presidente da República (Chefe de Estado e Titular do Poder Executivo), a Assembleia Nacional (Poder Legislativo) e os Tribunais (Poder Judicial, incluindo o Tribunal Constitucional e o Tribunal Supremo).',
        keyPoints: [
          'Presidente da República: Titular do Poder Executivo e Chefe de Estado.',
          'Assembleia Nacional: Parlamento unicameral angolano.',
          'Tribunal Constitucional: Fiscalização da constitucionalidade.',
        ],
      },
    ],
    examTip:
      'Os Artigos 1.º ao 25.º e 105.º ao 182.º da CRA de 2010 figuram entre os tópicos mais frequentes nas provas de cultura geral para a função pública.',
    source: 'Constituição da República de Angola (2010) — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
  },
  {
    id: 'mod-economia',
    categoryId: 'cat-economia',
    title: 'Estrutura Económica, Sistema Financeiro e Infraestruturas',
    summary:
      'Moeda nacional, papel do BNA, principais recursos naturais e corredores logísticos estratégicos.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'sec-econ-1',
        heading: '1. Sistema Monetário e Banco Central',
        content:
          'A moeda oficial é o Kwanza (AOA). O Banco Nacional de Angola (BNA) atua como banco central, com a missão de garantir a estabilidade de preços e preservar o valor da moeda nacional, além de supervisionar as instituições financeiras.',
        keyPoints: [
          'Moeda: Kwanza (código ISO: AOA).',
          'Banco Central: Banco Nacional de Angola (BNA).',
        ],
      },
      {
        id: 'sec-econ-2',
        heading: '2. Recursos Naturais e Corredor do Lobito',
        content:
          'Historicamente apoiada no petróleo bruto e nos diamantes, a economia angolana investe na diversificação através da agricultura, pescas, agroindústria e infraestruturas de transporte, com destaque para o Corredor do Lobito (Caminho de Ferro de Benguela).',
        keyPoints: [
          'Principais exportações tradicionais: petróleo bruto e diamantes.',
          'Corredor do Lobito: ligação ferroviária estratégica do Atlântico à fronteira leste (Luau).',
        ],
      },
    ],
    examTip:
      'Relacione sempre o papel institucional do BNA com a política monetária e distinga-o dos bancos comerciais públicos ou privados.',
    source: 'Banco Nacional de Angola / Ministério das Finanças — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
  },
  {
    id: 'mod-cultura',
    categoryId: 'cat-cultura',
    title: 'Línguas Nacionais, Literatura e Património Cultural',
    summary:
      'Diversidade linguística, escritores de referência e expressões musicais tradicionais e contemporâneas de Angola.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'sec-cult-1',
        heading: '1. Mosaico Linguístico e Património',
        content:
          'Além do Português, Angola possui um rico património linguístico constituído por diversas línguas nacionais, maioritariamente do grupo bantu, entre as quais Umbundu, Kimbundu, Kikongo, Chokwe, Nganguela e Kwanyama/Oshiwambo.',
        keyPoints: [
          'Umbundu: língua nacional mais falada no Planalto Central e sul-centro.',
          'Kimbundu e Kikongo: grande expressão histórica em Luanda, Malanje e Norte.',
        ],
      },
      {
        id: 'sec-cult-2',
        heading: '2. Literatura e Expressões Artísticas',
        content:
          'Na literatura destacam-se autores como António Agostinho Neto ("Sagrada Esperança"), Pepetela (Prémio Camões 1997, autor de "Mayombe"), Luandino Vieira e Manuel Rui. Na música e dança, o Semba ocupa lugar fundador na identidade cultural urbana.',
        keyPoints: [
          'Agostinho Neto: autor de "Sagrada Esperança".',
          'Pepetela: Prémio Camões em 1997.',
          'Semba: género musical e dança raiz de Luanda.',
        ],
      },
    ],
    examTip:
      'Associe corretamente autores às suas obras clássicas e lembre-se da data de inscrição de Mbanza Kongo na UNESCO (2017).',
    source: 'Ministério da Cultura / UEA — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
  },
  {
    id: 'mod-administracao',
    categoryId: 'cat-administracao',
    title: 'Administração Pública, Fiscalização e Cidadania',
    summary:
      'Princípios que regem o funcionário público, órgãos auxiliares e garantias do cidadão perante o Estado.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'sec-adm-1',
        heading: '1. Princípios da Administração Pública',
        content:
          'Nos termos do Artigo 198.º da CRA, a Administração Pública prossegue o interesse público e observa os princípios da igualdade, legalidade, justiça, proporcionalidade, imparcialidade, responsabilização, probidade administrativa e respeito pelo património público.',
        keyPoints: [
          'Legalidade: submissão total à Constituição e às leis.',
          'Probidade administrativa: integridade e transparência no serviço público.',
        ],
      },
      {
        id: 'sec-adm-2',
        heading: '2. Fiscalização e Defesa de Direitos',
        content:
          'O Tribunal de Contas fiscaliza a legalidade das finanças e contas públicas, enquanto a Provedoria de Justiça atua como órgão público independente na defesa dos direitos, liberdades e garantias dos cidadãos face à atuação administrativa.',
        keyPoints: [
          'Tribunal de Contas: controlo financeiro e orçamental externo.',
          'Provedor de Justiça: defesa dos direitos dos cidadãos.',
        ],
      },
    ],
    examTip:
      'Em concursos da função pública, os princípios do Artigo 198.º da CRA (legalidade, probidade, imparcialidade) são questão quase certa.',
    source: 'Constituição da República de Angola, Art. 198.º e 182.º — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
  },
];

export const INITIAL_EBOOKS: EbookItem[] = [
  {
    id: 'ebook-cra-guia',
    title: 'Guia Essencial da Constituição e Administração Pública',
    subtitle: 'Síntese de Artigos-Chave para Concursos Públicos em Angola',
    author: 'Equipa Editorial Demonstrativa',
    categoryId: 'cat-constituicao',
    pagesCount: 24,
    format: 'Leitura Offline',
    coverImage: '/src/assets/images/capa_constituicao_manual_1797603393452.jpg',
    description:
      'Manual demonstrativo de leitura rápida offline com os princípios fundamentais, órgãos de soberania, símbolos nacionais e regras de probidade administrativa.',
    source: 'Constituição da República de Angola (2010) — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    chapters: [
      {
        id: 'cap-1',
        title: 'Capítulo 1 — Princípios Fundamentais do Estado (Art. 1.º ao 19.º)',
        content: [
          'A República de Angola é uma Nação una e indivisível, constituída como Estado Democrático de Direito, assente na soberania popular, no primado da Constituição e da lei e na separação de poderes.',
          'Nos termos do Artigo 18.º, são Símbolos Nacionais a Bandeira Nacional, a Insígnia Nacional e o Hino Nacional ("Angola Avante!"). O Artigo 19.º consagra o Português como língua oficial e garante a proteção e valorização das línguas nacionais.',
        ],
      },
      {
        id: 'cap-2',
        title: 'Capítulo 2 — Órgãos de Soberania e Função Pública',
        content: [
          'Os órgãos de soberania compreendem o Presidente da República, a Assembleia Nacional e os Tribunais (Artigo 105.º). O Presidente da República é o Chefe de Estado, o Titular do Poder Executivo e o Comandante-em-Chefe das Forças Armadas Angolanas.',
          'A Administração Pública rege-se pelo interesse público e pelos princípios da igualdade, legalidade, justiça, proporcionalidade, imparcialidade, boa-fé, responsabilização e probidade administrativa (Artigo 198.º).',
        ],
      },
    ],
  },
  {
    id: 'ebook-historia-resumo',
    title: 'Compêndio de História e Identidade de Angola',
    subtitle: 'Dos Reinos Históricos à Reconciliação Nacional',
    author: 'Equipa Editorial Demonstrativa',
    categoryId: 'cat-historia',
    pagesCount: 18,
    format: 'Leitura Offline',
    coverImage: '/src/assets/images/capa_historia_angola_1797603394511.jpg',
    description:
      'Ficha editorial demonstrativa cobrindo a herança dos reinos do Kongo e Ndongo, datas da luta de libertação, Independência Nacional e marcos da paz.',
    source: 'Portal do Governo / UNESCO — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    chapters: [
      {
        id: 'cap-h1',
        title: 'Capítulo 1 — Raízes Históricas e Património',
        content: [
          'O território angolano guarda testemunhos seculares de organização política e cultural, entre os quais se destaca Mbanza Kongo, antiga capital do Reino do Kongo, inscrita pela UNESCO como Património Mundial em 2017.',
          'No século XVII, a resistência diplomática e militar da Rainha Njinga Mbandi nos reinos do Ndongo e da Matamba permanece um dos capítulos mais estudados da história de Angola.',
        ],
      },
      {
        id: 'cap-h2',
        title: 'Capítulo 2 — Independência e Construção da Paz',
        content: [
          'Após o início da luta armada em 1961 e os Acordos do Alvor em Janeiro de 1975, Angola alcançou a Independência a 11 de Novembro de 1975, proclamada por António Agostinho Neto.',
          'A 4 de Abril de 2002, com o Memorando de Entendimento do Luena, encerrou-se o conflito armado interno, data desde então celebrada como Dia da Paz e Reconciliação Nacional.',
        ],
      },
    ],
  },
  {
    id: 'ebook-geografia-atlas',
    title: 'Caderno de Geografia e Organização Territorial',
    subtitle: 'Limites Geográficos, Relevo, Rios e Divisão Administrativa',
    author: 'Equipa Editorial Demonstrativa',
    categoryId: 'cat-geografia',
    pagesCount: 14,
    format: 'PDF Preparado',
    description:
      'Estrutura preparada para anexar o PDF oficial do atlas ou ler imediatamente em modo resumo offline sobre fronteiras, relevo e províncias.',
    source: 'IGCA / Lei n.º 14/24 — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    chapters: [
      {
        id: 'cap-g1',
        title: 'Capítulo 1 — Fronteiras, Relevo e Bacias Hidrográficas',
        content: [
          'Angola possui uma extensão territorial aproximada de 1.246.700 km² e uma extensa faixa atlântica de cerca de 1.650 km. Faz fronteira com a República do Congo, República Democrática do Congo, Zâmbia e Namíbia.',
          'O relevo apresenta planícies litorais, escarpas e o Planalto Central, onde se ergue o Morro do Môco (Huambo, ~2.620 m) e onde nascem importantes cursos de água como o Rio Kwanza.',
        ],
      },
    ],
  },
  {
    id: 'ebook-economia-financas',
    title: 'Noções de Economia Nacional e Finanças Públicas',
    subtitle: 'BNA, Kwanza, Setores Estratégicos e Orçamento Geral do Estado',
    author: 'Equipa Editorial Demonstrativa',
    categoryId: 'cat-economia',
    pagesCount: 16,
    format: 'EPUB Preparado',
    description:
      'Resumo preparatório para concursos das áreas financeira e administrativa, pronto para futura ligação a ficheiros externos via Firebase Storage.',
    source: 'Banco Nacional de Angola — Conteúdo de Demonstração',
    verifiedAt: '2026-12-18',
    verificationStatus: 'demo',
    chapters: [
      {
        id: 'cap-e1',
        title: 'Capítulo 1 — Moeda, Banco Central e Diversificação',
        content: [
          'O Kwanza (AOA) é a moeda nacional, sob gestão monetária do Banco Nacional de Angola (BNA). A estabilidade macroeconómica e o fomento à produção nacional constituem eixos recorrentes nos programas de desenvolvimento.',
          'Infraestruturas como o Corredor do Lobito ligam os portos atlânticos às redes regionais de transporte, impulsionando o comércio e a integração regional na SADC.',
        ],
      },
    ],
  },
];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'ach-primeiro-passo',
    title: 'Primeiro Passo',
    description: 'Respondeu à sua primeira pergunta de preparação.',
    icon: 'Award',
    checkUnlocked: (p) => Object.keys(p.answeredQuestions).length >= 1,
  },
  {
    id: 'ach-estudante-10',
    title: 'Base Sólida',
    description: 'Respondeu a pelo menos 10 questões distintas.',
    icon: 'Target',
    checkUnlocked: (p) => Object.keys(p.answeredQuestions).length >= 10,
  },
  {
    id: 'ach-estudante-todas',
    title: 'Domínio Completo',
    description: 'Praticou pelo menos 20 questões do banco de estudo.',
    icon: 'Trophy',
    checkUnlocked: (p) => Object.keys(p.answeredQuestions).length >= 20,
  },
  {
    id: 'ach-simulado-1',
    title: 'Prova de Fogo',
    description: 'Concluiu o seu primeiro simulado com cronómetro.',
    icon: 'Clock',
    checkUnlocked: (p) => p.simulationHistory.length >= 1,
  },
  {
    id: 'ach-simulado-excelencia',
    title: 'Nota de Mérito',
    description: 'Alcançou 80% ou mais num simulado completo.',
    icon: 'ShieldCheck',
    checkUnlocked: (p) => p.simulationHistory.some((s) => s.scorePercent >= 80),
  },
  {
    id: 'ach-desafio-1',
    title: 'Disciplina Diária',
    description: 'Completou o Desafio Diário pela primeira vez.',
    icon: 'Flame',
    checkUnlocked: (p) => Object.keys(p.dailyChallenges).length >= 1,
  },
  {
    id: 'ach-leitor',
    title: 'Leitor Dedicado',
    description: 'Concluiu a leitura de pelo menos 2 módulos ou eBooks.',
    icon: 'BookCheck',
    checkUnlocked: (p) => p.completedModuleIds.length + p.readEbookIds.length >= 2,
  },
  {
    id: 'ach-pontos-200',
    title: 'Candidato Preparado',
    description: 'Acumulou 200 pontos ou mais nos seus estudos.',
    icon: 'Compass',
    checkUnlocked: (p) => p.totalPoints >= 200,
  },
];

export const DEFAULT_USER_STATE: UserState = {
  profile: {
    name: 'Candidato(a)',
    targetExam: 'Concurso Público Geral',
    province: 'Luanda',
  },
  preferences: {
    darkMode: false,
    timerSound: true,
    showDemoNotice: true,
    readerFontSize: 'md',
  },
  progress: {
    answeredQuestions: {},
    completedModuleIds: [],
    readEbookIds: [],
    simulationHistory: [],
    dailyChallenges: {},
    totalPoints: 0,
    currentStreakDays: 0,
    bestStreakDays: 0,
    lastActiveDate: null,
  },
};

export const INITIAL_DB_PAYLOAD: DatabasePayload = {
  version: 1,
  categories: INITIAL_CATEGORIES,
  questions: INITIAL_QUESTIONS,
  studyModules: INITIAL_STUDY_MODULES,
  ebooks: INITIAL_EBOOKS,
  adminPin: '2026',
};
