export type LegacyMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
};

export type LegacyProject = {
  id: string;
  slug: string;
  name: string;
  year: string;
  category: string;
  description: string;
  longDescription: string;
  specs: string[];
  achievements: string[];
  historyUrl: string;
  media: LegacyMedia;
  sections?: Array<{
    label: string;
    title: string;
    content: string;
  }>;
  gallery?: {
    carImages: string[];
    creatorImages: string[];
  };
};

export type LegacyPageData = {
  brand: {
    name: string;
    slogan: string;
    ctaLabel: string;
  };
  sections: Array<{
    id: string;
    title: string;
    content: string;
  }>;
  timeline: Array<{
    year: string;
    title: string;
    description: string;
  }>;
  projects: LegacyProject[];
  scrapedAssets: {
    siteUrl: string;
    extractedTexts: string[];
    extractedImages: string[];
    extractedVideos: string[];
  };
};

export const legacyData: LegacyPageData = {
  brand: {
    name: "FEI Legacy",
    slogan: "Feitos de passado, movidos ao futuro",
    ctaLabel: "Conheca a equipe",
  },
  sections: [
    {
      id: "historia",
      title: "Nossa Historia",
      content:
        "O FEI Legacy conecta geracoes de projetos e carros de competicao desenvolvidos com paixao, engenharia e performance no Centro Universitario da FEI.",
    },
    {
      id: "projetos",
      title: "Legado dos Carros",
      content:
        "Uma curadoria dos projetos mais marcantes, combinando design, telemetria e evolucao aerodinamica para transformar aprendizado em pista.",
    },
  ],
  timeline: [
    {
      year: "1968",
      title: "FEI X-1",
      description: "Primeiro prototipo oficial da instituicao, idealizado pelo Professor Rigoberto Soler.",
    },
    {
      year: "1970",
      title: "FEI X-3",
      description:
        "Gran Turismo experimental apresentado no Salao do Automovel, com proposta de alta performance.",
    },
    {
      year: "2000",
      title: "FEI Mileages",
      description:
        "Projeto focado em eficiencia energetica para competicoes como a Eco Shell Marathon.",
    },
    {
      year: "2008",
      title: "FEI X-20",
      description:
        "Prototipo avancado com automacao e IA, apresentado no Salao do Automovel de Sao Paulo.",
    },
  ],
  projects: [
    {
      id: "fei-x-1",
      slug: "fei-x-1",
      name: "FEI X-1",
      year: "1968",
      category: "Onde tudo comecou",
      description:
        "Primeiro prototipo oficial criado dentro da instituicao para demonstrar capacidade tecnica de alunos e professores.",
      longDescription:
        "O FEI X-1 foi idealizado pelo Professor Rigoberto Soler e se tornou um laboratorio sobre rodas. O projeto estabeleceu as bases de design e experimentacao que marcariam a cultura automotiva da FEI por decadas.",
      specs: ["Primeiro prototipo oficial FEI", "Laboratorio sobre rodas", "Concepcao de Rigoberto Soler"],
      achievements: [
        "Marco inicial da linhagem de prototipos FEI",
        "Consolidacao da cultura de engenharia aplicada",
        "Base tecnica para os proximos projetos da serie X",
      ],
      historyUrl: "https://feix1-historia.my.canva.site/",
      sections: [
        {
          label: "Origem do Projeto",
          title: "Primeiro prototipo oficial da FEI",
          content:
            "O projeto foi idealizado pelo icônico Professor Rigoberto Soler, um dos nomes mais influentes do design automotivo no Brasil. O X-1 foi apresentado em 1968 como o primeiro prototipo oficial criado dentro da instituicao, com a missao de demonstrar capacidade tecnica de alunos e professores como um laboratorio sobre rodas.",
        },
        {
          label: "Design e Aerodinamica",
          title: "Forma futurista para uma epoca pioneira",
          content:
            "Mesmo concebido em um periodo de recursos limitados, o X-1 trazia leitura aerodinamica ousada. O visual foi descrito como futurista e agressivo, com foco em eficiencia de fluxo de ar e identidade visual marcante para representar inovacao nacional.",
        },
        {
          label: "Motorizacao",
          title: "Base Volkswagen com espirito experimental",
          content:
            "Registros historicos da pagina original indicam uso de motor Volkswagen no conceito do projeto. A versao reconstruida preserva o carater tecnico e didatico, destacando o equilibrio entre viabilidade mecanica e visao de prototipo.",
        },
        {
          label: "O Criador",
          title: "Prof. Rigoberto Soler Gisbert",
          content:
            "Professor, designer e visionario, Rigoberto Soler foi uma das figuras centrais do design automotivo brasileiro. Alem do X-1, participou de projetos icônicos e da consolidacao do Departamento de Estudos e Pesquisas de Veiculos (D.E.P.V), reforcando o potencial da engenharia nacional.",
        },
      ],
      gallery: {
        carImages: [
          "https://feix1-historia.my.canva.site/_assets/media/a63205d00ecd640ef59fdf1a1af40885.png",
          "https://feix1-historia.my.canva.site/_assets/media/83398fd99497d8c3b993a02bec929445.png",
          "https://feix1-historia.my.canva.site/_assets/media/f8aeb27581803285162ace97c3587ba2.png",
          "https://feix1-historia.my.canva.site/_assets/media/222cfea62acd9e6b6002f1781d27d6f0.png",
        ],
        creatorImages: [
          "https://feix1-historia.my.canva.site/_assets/media/29ad1be4972b276909484621067a1ad0.png",
          "https://feix1-historia.my.canva.site/_assets/media/c90c43f3c6e1339dc104a5f0b6c0277f.png",
          "https://feix1-historia.my.canva.site/_assets/media/e3bf5ae3a845783a343df00aa2773b1f.png",
        ],
      },
      media: {
        type: "image",
        src: "https://fei-legacy.my.canva.site/_assets/media/2a22cbd4265c3592aa15f9977a645261.png",
        alt: "FEI X-1",
      },
    },
    {
      id: "fei-x-3",
      slug: "fei-x-3",
      name: "FEI X-3",
      year: "1970",
      category: "O futuro comecou em 1970",
      description:
        "Gran Turismo experimental apresentado em 1970 com motor V8 e capacidade de atingir 200 km/h.",
      longDescription:
        "Conhecido como Lavinia, o FEI X-3 foi desenvolvido por Rigoberto Soler e representou um salto de sofisticacao para a epoca. O carro foi apresentado no Salao do Automovel de 1970 como visao de alto desempenho nacional.",
      specs: ["Motor V8", "Ate 200 km/h", "Conceito Gran Turismo"],
      achievements: [
        "Salto tecnico em relacao ao FEI X-1",
        "Reconhecimento no Salao do Automovel de 1970",
        "Icone historico do legado FEI",
      ],
      historyUrl: "https://feix1-historia.my.canva.site/fei-x-3-o-futuro-chegou-em-1970",
      media: {
        type: "image",
        src: "https://fei-legacy.my.canva.site/_assets/media/1d2a742b663864a6981df85fb1314781.png",
        alt: "FEI X-3",
      },
    },
    {
      id: "fei-mileages",
      slug: "fei-mileages",
      name: "FEI Mileages",
      year: "2000",
      category: "Referencia em eficiencia",
      description:
        "Projeto criado para competicoes de eficiencia energetica, buscando maxima autonomia por litro de combustivel.",
      longDescription:
        "Os Mileages nasceram para competir em desafios de eficiencia como a Eco Shell Marathon. O foco sempre foi engenharia leve, baixa resistencia ao rolamento e consumo minimo, com alto rigor experimental.",
      specs: ["Foco em eficiencia energetica", "Plataforma para Eco Shell Marathon", "Otimizacao de consumo"],
      achievements: [
        "Consolidacao da frente de pesquisa em eficiencia",
        "Formacao tecnica em projeto orientado a consumo",
        "Projeto referencia no legado academico FEI",
      ],
      historyUrl: "https://feix1-historia.my.canva.site/fei-mileages",
      media: {
        type: "image",
        src: "https://fei-legacy.my.canva.site/_assets/media/97bcefcd7207a58e98ccde8dc97e3d2f.jpg",
        alt: "FEI Mileages",
      },
    },
    {
      id: "fei-x-20",
      slug: "fei-x-20",
      name: "FEI X-20",
      year: "2008",
      category: "Potencia, inovacao e tecnologia",
      description:
        "Prototipo avancado desenvolvido entre 2007 e 2008, integrando automacao e inteligencia artificial.",
      longDescription:
        "Coordenado pelo professor Ricardo Bock, o FEI X-20 foi apresentado no Salao do Automovel de Sao Paulo em 2008. Alem da performance, o projeto destacou automacao e IA como vitrine tecnologica da FEI.",
      specs: ["Desenvolvido em 2007-2008", "Automacao e IA embarcadas", "Exibido no Salao de SP 2008"],
      achievements: [
        "Marco dos 40 anos do D.E.P.V.",
        "Um dos prototipos mais avancados da linhagem FEI",
        "Integracao de tecnologia digital com design automotivo",
      ],
      historyUrl: "https://feix1-historia.my.canva.site/fei-x20",
      media: {
        type: "image",
        src: "https://fei-legacy.my.canva.site/_assets/video/cbc663152c43b03e7e6020fe68bd16f4.jpg",
        alt: "FEI X-20",
      },
    },
  ],
  scrapedAssets: {
    siteUrl: "https://fei-legacy.my.canva.site/",
    extractedTexts: [
      "FEI Legacy",
      "Conheca a equipe",
      "Feitos de passado, movidos ao futuro",
      "Terms & Support",
      "Privacy Policy",
    ],
    extractedImages: [
      "https://fei-legacy.my.canva.site/_assets/video/1c350ef20d3a7e44f071db144c4157c5.jpg",
      "https://fei-legacy.my.canva.site/_assets/media/2a22cbd4265c3592aa15f9977a645261.png",
      "https://fei-legacy.my.canva.site/_assets/media/1d2a742b663864a6981df85fb1314781.png",
      "https://fei-legacy.my.canva.site/_assets/media/97bcefcd7207a58e98ccde8dc97e3d2f.jpg",
      "https://fei-legacy.my.canva.site/_assets/video/cbc663152c43b03e7e6020fe68bd16f4.jpg",
    ],
    extractedVideos: [
      "https://fei-legacy.my.canva.site/_assets/video/e0a7caa1ba89dd1a9debddf7eede0236.jpg",
      "https://fei-legacy.my.canva.site/_assets/video/cbc663152c43b03e7e6020fe68bd16f4.jpg",
    ],
  },
};

export function getProjectBySlug(slug: string) {
  return legacyData.projects.find((project) => project.slug === slug);
}
