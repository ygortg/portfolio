/**
 * ============================================================================
 * PORTFOLIO DATA LAYER (Fonte Única de Verdade)
 * ============================================================================
 * Separar os dados da lógica visual é uma prática essencial no Front-end
 * moderno (muito usada em React/Vue/Angular e em dashboards analíticos).
 *
 * Para adicionar um novo projeto, habilidade ou consulta SQL no futuro,
 * basta editar este arquivo — a interface se atualiza automaticamente!
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Ygor Torres',
    fullName: 'Ygor Torres Gomes',
    location: 'Rio de Janeiro, RJ',
    email: 'ygort97@gmail.com',
    github: 'https://github.com/ygortg',
    linkedin: 'https://www.linkedin.com/in/ygor-torres-b46118200',
    roles: [
      'Desenvolvedor Full-Stack',
      'Analista de Dados (SQL & SAS)',
      'Front-end & UI Engineer',
      'Python • C# .NET • React • Databricks'
    ]
  },

  /**
   * Central de Currículos (PDF) para Recrutadores
   * Basta substituir os arquivos em assets/curriculos/ mantendo o nome, ou atualizar os caminhos aqui.
   */
  resumes: [
    {
      id: 'fullstack',
      badge: 'TRILHA ENGENHARIA',
      title: 'Desenvolvedor Full-Stack',
      subtitle: 'C# • .NET • React • AngularJS • Python • SQL',
      icon: 'fas fa-code',
      accent: 'primary',
      filePath: 'assets/curriculos/Ygor_Torres_Curriculo_FullStack.pdf',
      downloadName: 'Ygor_Torres_Curriculo_FullStack.pdf',
      summary:
        'Foco em construção de sistemas corporativos, interfaces responsivas, APIs REST, refatoração de código legado e integração com SQL Server e Oracle.',
      highlights: [
        'NSP Tecnologia — Dev Full-Stack Jr (C# .NET, AngularJS, SQL Server & Oracle)',
        'Bradesco Financiamentos — Data Analytics em bases com milhões de registros',
        'Projetos em Python (FastAPI), React e certificação Inglês C1 (EF SET)'
      ],
      idealFor: 'Vagas de Front-end, Back-end ou Full-Stack (Web & APIs)'
    },
    {
      id: 'data',
      badge: 'TRILHA ANALYTICS',
      title: 'Analista de Dados',
      subtitle: 'SQL • SAS • Python • Databricks • Modelagem de KPIs',
      icon: 'fas fa-chart-line',
      accent: 'secondary',
      filePath: 'assets/curriculos/Ygor_Torres_Curriculo_Analista_Dados.pdf',
      downloadName: 'Ygor_Torres_Curriculo_Analista_Dados.pdf',
      summary:
        'Foco em extração e tratamento de grandes volumes de dados (SQL e SAS), políticas de crédito, avaliação de riscos, KPIs estratégicos e Databricks.',
      highlights: [
        'Bradesco Financiamentos — 2 anos em Data Analytics (SQL, SAS & Motor de Crédito)',
        'NSP Tecnologia — Relatórios Crystal Reports e otimização de consultas SQL/Oracle',
        'Pipelines em Python, estudos em Databricks (Lakehouse/Delta Lake) e Inglês C1'
      ],
      idealFor: 'Vagas de Data Analytics, BI, Crédito, Risco ou Dados com Python/SQL'
    }
  ],

  /**
   * Projetos em Destaque
   * Inclui metadados técnicos para filtros e para o modal de estudo de caso.
   */
  projects: [
    {
      id: 'gelateria-artesanal',
      title: 'Gelateria Artesanal',
      subtitle: 'Experiência Web Institucional & Vitrine Interativa',
      category: ['react', 'ui'],
      categoryLabel: 'React & UI Design',
      year: '2024',
      image: 'assets/projeto01.png',
      fallbackImage: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800&auto=format&fit=crop&q=80',
      description:
        'Aplicação web institucional moderna e responsiva desenvolvida para apresentar os sabores, história e identidade visual de uma gelateria artesanal.',
      challenge:
        'Criar uma navegação fluida entre múltiplas rotas (Home, Sabores, Sobre) mantendo identidade visual vibrante, carregamento rápido e total adaptação em dispositivos móveis.',
      architecture: [
        'Componentização modular em React para reaproveitamento de cabeçalho, rodapé e cards de sabores.',
        'Estilização responsiva com CSS3 moderno e hierarquia tipográfica voltada para leitura escaneável.',
        'Deploy contínuo configurado no Netlify com rotas otimizadas.'
      ],
      metrics: [
        { label: 'Foco', value: 'UI/UX Responsivo' },
        { label: 'Arquitetura', value: 'SPA Modular' },
        { label: 'Deploy', value: 'Netlify CI' }
      ],
      tags: ['React', 'CSS3', 'Node.js', 'SPA'],
      demoUrl: 'https://gelateriaartesanal.netlify.app/',
      repoUrl: 'https://github.com/ygortg/sorveteria-artesanal'
    },
    {
      id: 'ecommerce-oculos',
      title: 'E-Commerce Óculos',
      subtitle: 'Vitrine Comercial & Catálogo Dinâmico',
      category: ['react', 'ecommerce'],
      categoryLabel: 'E-Commerce',
      year: '2024',
      image: 'assets/projeto02.png',
      fallbackImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
      description:
        'Aplicação de comércio eletrônico para ótica com catálogo interativo, apresentação de produtos de grau e sol e foco em clareza na jornada de compra.',
      challenge:
        'Organizar grande volume de informações de produtos e diferenciais comerciais em um layout limpo, sem poluição visual e com escopo de estilos isolado.',
      architecture: [
        'Uso de CSS Modules para encapsular estilos por componente e evitar colisões de classes.',
        'Grid adaptativo de produtos que reorganiza cards automaticamente entre desktop, tablet e mobile.',
        'Estruturação semântica para boa acessibilidade e SEO inicial.'
      ],
      metrics: [
        { label: 'Estilos', value: 'CSS Modules' },
        { label: 'Layout', value: 'Grid Responsivo' },
        { label: 'Hospedagem', value: 'GitHub Pages' }
      ],
      tags: ['React', 'JavaScript', 'CSS Modules', 'E-Commerce'],
      demoUrl: 'https://ygortg.github.io/e-commerce-oculos/',
      repoUrl: 'https://github.com/ygortg/e-commerce-oculos'
    },
    {
      id: 'agencia-branding',
      title: 'Agência de Branding',
      subtitle: 'Landing Page de Alta Conversão & Tema Dinâmico',
      category: ['react', 'ui'],
      categoryLabel: 'UI & Animações',
      year: '2024',
      image: 'assets/projeto03.png',
      fallbackImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      description:
        'Landing page moderna para agência de branding e design digital, combinando micro-interações, alternância de tema e apresentação estratégica de serviços.',
      challenge:
        'Construir uma página de forte apelo visual e identidade de marca, equilibrando animações suaves com excelente desempenho de renderização.',
      architecture: [
        'Gerenciamento de estado em React para alternância instantânea de tema (Claro/Escuro).',
        'Transições suaves e micro-interações pensadas para guiar o olhar do visitante até o CTA.',
        'Estrutura de componentes desacoplados facilitando a expansão de novos cases.'
      ],
      metrics: [
        { label: 'Interatividade', value: 'Theme Switcher' },
        { label: 'Objetivo', value: 'Conversão & Marca' },
        { label: 'Stack', value: 'React + ES6+' }
      ],
      tags: ['React', 'JavaScript', 'Animations', 'Theme UI'],
      demoUrl: 'https://ygortg.github.io/agencia-branding-page/',
      repoUrl: 'https://github.com/ygortg/agencia-branding-page'
    },
    {
      id: 'caca-jogos',
      title: 'CaçaJogos',
      subtitle: 'Single Page Application de Catálogo de Jogos',
      category: ['ui', 'Python'],
      categoryLabel: 'Python & Front-end',
      year: '2026',
      image: 'assets/projeto04.png',
      fallbackImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      description:
        'Single Page Application para catálogo de jogos, com interface moderna e experiência de usuário otimizada.',
      challenge:
        'Construir uma aplicação performática e intuitiva para navegação em catálogos de jogos, com foco em usabilidade e design responsivo.',
      architecture: [
        'Gerenciamento de API para integração com backend e obtenção de dados de jogos.',
        'Banco de dados estruturado para suportar consultas rápidas e eficientes.',
        'Interatividade com bots de Discord para notificações e atualizações de preço de jogos.',
      ],
      metrics: [
        { label: 'Interatividade', value: 'Bots de Discord' },
        { label: 'Objetivo', value: 'Pesquisa de Preços de Jogos' },
        { label: 'Stack', value: 'HTML, CSS, Python' }
      ],
      tags: ['HTML', 'Python', 'Discord Bots'],
      demoUrl: 'https://github.com/ygortg/CacaJogos',
      repoUrl: 'https://github.com/ygortg/CacaJogos'
    },
    {
      id: 'cmlife',
      title: 'CMLife',
      subtitle: 'Página Institucional de Clínica Médica com Agendamento Online',
      category: ['ui'],
      categoryLabel: 'Front-end',
      year: '2022',
      image: 'assets/projeto05.png',
      fallbackImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      description:
        'Página institucional para clínica médica, com informações sobre serviços, equipe e agendamento online de consultas.',
      challenge:
        'Criar uma interface clara e acessível para pacientes, com destaque para agendamento online e informações de contato.',
      architecture: [
        'Estruturação semântica para boa acessibilidade e SEO inicial',
        'Design responsivo para dispositivos móveis e desktops',
        'Utilização de CSS3 e HTML5 para estilização e layout',
      ],
      metrics: [
        { label: 'Interatividade', value: 'Interface Responsiva' },
        { label: 'Objetivo', value: 'Agendamento Online' },
        { label: 'Stack', value: 'HTML, CSS' }
      ],
      tags: ['HTML', 'CSS'],
      demoUrl: 'https://ygortg.github.io/pagina-cmlife/',
      repoUrl: 'https://github.com/ygortg/pagina-cmlife'
    },
        {
      id: 'doctorcare',
      title: 'DoctorCare',
      subtitle: 'Single Page Application de Clínica Médica com Agendamento Online',
      category: ['ui'],
      categoryLabel: 'Front-end',
      year: '2022',
      image: 'assets/projeto06.png',
      fallbackImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      description:
        'Single Page Application para clínica médica, com informações sobre serviços, equipe e agendamento online de consultas.',
      challenge:
        'Criar uma interface clara e acessível para pacientes, com destaque para agendamento online e informações de contato.',
      architecture: [
        'Estruturação semântica para boa acessibilidade e SEO inicial',
        'Design responsivo para dispositivos móveis e desktops',
        'Utilização de CSS3 e HTML5 para estilização e layout',
      ],
      metrics: [
        { label: 'Interatividade', value: 'Interface Responsiva' },
        { label: 'Objetivo', value: 'Agendamento Online' },
        { label: 'Stack', value: 'HTML, CSS' }
      ],
      tags: ['HTML', 'CSS'],
      demoUrl: 'https://ygortg.github.io/doctorCare/',
      repoUrl: 'https://github.com/ygortg/doctorCare'
    }
  ],

  /**
   * Matriz de Competências (usada tanto nos cards quanto no gráfico analítico)
   */
  skills: [
    { name: 'React.js & AngularJS', area: 'frontend', level: 88, icon: 'fab fa-react', color: '#61DAFB', detail: 'SPAs, Hooks, Componentização e Interfaces Corporativas' },
    { name: 'JavaScript / TypeScript', area: 'frontend', level: 90, icon: 'fab fa-js-square', color: '#F7DF1E', detail: 'ES6+, DOM, Async/Await, Fetch e Arquitetura Modular' },
    { name: 'HTML5 Semântico', area: 'frontend', level: 95, icon: 'fab fa-html5', color: '#E34F26', detail: 'Acessibilidade (ARIA), SEO e Estrutura Limpa' },
    { name: 'CSS3 & Sass / SCSS', area: 'frontend', level: 92, icon: 'fab fa-css3-alt', color: '#38BDF8', detail: 'Grid, Flexbox, Variáveis, Animações e Design Responsivo' },
    { name: 'SQL (Server, Oracle, SQLite)', area: 'data', level: 92, icon: 'fas fa-database', color: '#00F59B', detail: 'Bases volumosas, CTEs, Joins, Otimização e Modelagem de KPIs' },
    { name: 'SAS', area: 'data', level: 88, icon: 'fas fa-chart-bar', color: '#38BDF8', detail: 'DATA Step, PROC SQL, Políticas de Crédito e Monitoramento' },
    { name: 'Python (FastAPI & Dados)', area: 'data', level: 84, icon: 'fab fa-python', color: '#FBBF24', detail: 'Ingestão via APIs, Automação, FastAPI e Rotinas Analíticas' },
    { name: 'Databricks & Crystal Reports', area: 'data', level: 80, icon: 'fas fa-chart-line', color: '#FF6B4A', detail: 'Lakehouse, Delta Lake e Relatórios Gerenciais Corporativos' },
    { name: 'C# & .NET', area: 'tools', level: 85, icon: 'fas fa-server', color: '#9D7BFF', detail: 'Serviços Back-end, APIs RESTful e Refatoração de Legado' },
    { name: 'Node.js', area: 'tools', level: 78, icon: 'fab fa-node-js', color: '#339933', detail: 'APIs REST, Ecossistema NPM e Scripts de Automação' },
    { name: 'Git & GitHub', area: 'tools', level: 88, icon: 'fab fa-git-alt', color: '#F05032', detail: 'Versionamento, Branches, PRs, Clean Code e GitHub Pages' }
  ],

  /**
   * Dados do Gráfico Radar (6 eixos de perfil híbrido Front-end + Dados)
   */
  radarProfiles: {
    all: {
      label: 'Perfil Completo (Híbrido)',
      axes: [
        { label: 'UI / CSS', value: 92 },
        { label: 'React & JS', value: 89 },
        { label: 'SQL & Dados', value: 88 },
        { label: 'SAS Analytics', value: 84 },
        { label: 'Clean Code', value: 90 },
        { label: 'UX & Perf.', value: 87 }
      ],
      summary: {
        focusScore: '90%',
        focusLabel: 'Índice Híbrido UI + Dados',
        highlight: 'Conecta engenharia de interface com decisões orientadas a métricas.'
      }
    },
    frontend: {
      label: 'Foco Front-end Engineering',
      axes: [
        { label: 'UI / CSS', value: 95 },
        { label: 'React & JS', value: 92 },
        { label: 'SQL & Dados', value: 70 },
        { label: 'SAS Analytics', value: 65 },
        { label: 'Clean Code', value: 92 },
        { label: 'UX & Perf.', value: 91 }
      ],
      summary: {
        focusScore: '92%',
        focusLabel: 'Maestria em Interfaces',
        highlight: 'Interfaces fluidas, responsivas, acessíveis e componentizadas.'
      }
    },
    data: {
      label: 'Foco Análise de Dados',
      axes: [
        { label: 'UI / CSS', value: 78 },
        { label: 'React & JS', value: 80 },
        { label: 'SQL & Dados', value: 93 },
        { label: 'SAS Analytics', value: 89 },
        { label: 'Clean Code', value: 88 },
        { label: 'UX & Perf.', value: 86 }
      ],
      summary: {
        focusScore: '91%',
        focusLabel: 'Capacidade Analítica',
        highlight: 'Extração, tratamento e visualização clara de dados com SQL & SAS.'
      }
    }
  },

  /**
   * Consultas Interativas do Data Playground (SQL & SAS)
   * Cada preset simula a execução de uma consulta real sobre o perfil do Ygor.
   */
  sqlPresets: [
    {
      id: 'data-stack',
      label: 'Stack de Dados (SQL)',
      badge: 'SQL',
      query: `SELECT tecnologia, categoria, proficiencia_pct, aplicacao
FROM ygor_skills
WHERE categoria = 'Análise de Dados'
ORDER BY proficiencia_pct DESC;`,
      execTimeMs: 11,
      columns: ['tecnologia', 'categoria', 'proficiencia_pct', 'aplicacao'],
      metricColumn: 'proficiencia_pct',
      rows: [
        { tecnologia: 'SQL', categoria: 'Análise de Dados', proficiencia_pct: 88, aplicacao: 'CTEs, Joins, KPIs & Modelagem' },
        { tecnologia: 'Data Viz / UI', categoria: 'Análise de Dados', proficiencia_pct: 86, aplicacao: 'Dashboards interativos na Web' },
        { tecnologia: 'SAS', categoria: 'Análise de Dados', proficiencia_pct: 84, aplicacao: 'DATA Step, PROC SQL & Relatórios' },
        { tecnologia: 'JavaScript Analytics', categoria: 'Análise de Dados', proficiencia_pct: 90, aplicacao: 'Manipulação & Visualização no Browser' }
      ],
      insight: 'Combinação rara: transforma consultas SQL/SAS brutas em dashboards web interativos sem perder performance.'
    },
    {
      id: 'frontend-stack',
      label: 'Stack Front-end (SQL)',
      badge: 'SQL',
      query: `SELECT tecnologia, proficiencia_pct, foco_principal
FROM ygor_skills
WHERE categoria = 'Front-end'
ORDER BY proficiencia_pct DESC;`,
      execTimeMs: 9,
      columns: ['tecnologia', 'proficiencia_pct', 'foco_principal'],
      metricColumn: 'proficiencia_pct',
      rows: [
        { tecnologia: 'HTML5 Semântico', proficiencia_pct: 95, foco_principal: 'Acessibilidade, SEO & Arquitetura' },
        { tecnologia: 'CSS3 Avançado', proficiencia_pct: 92, foco_principal: 'Grid, Animações & Design Systems' },
        { tecnologia: 'JavaScript (ES6+)', proficiencia_pct: 90, foco_principal: 'Lógica, Interatividade & APIs' },
        { tecnologia: 'React.js', proficiencia_pct: 88, foco_principal: 'SPAs, Hooks & Componentização' },
        { tecnologia: 'Sass / SCSS', proficiencia_pct: 82, foco_principal: 'Estilos escaláveis & modulares' }
      ],
      insight: 'Forte domínio dos fundamentos da Web (HTML/CSS/JS puro), garantindo código limpo mesmo fora de frameworks.'
    },
    {
      id: 'sas-summary',
      label: 'Experiência Profissional (SAS)',
      badge: 'SAS',
      query: `PROC SQL;
  SELECT empresa, atuacao, periodo, impacto_score
  FROM ygor.experiencia_profissional
  ORDER BY impacto_score DESC;
QUIT;`,
      execTimeMs: 14,
      columns: ['empresa', 'atuacao', 'periodo', 'impacto_score'],
      metricColumn: 'impacto_score',
      rows: [
        { empresa: 'Bradesco Financiamentos', atuacao: 'Data Analytics (SQL, SAS, Crédito & KPIs)', periodo: '2 anos', impacto_score: 96 },
        { empresa: 'NSP Tecnologia', atuacao: 'Dev Full-Stack Jr (C# .NET, AngularJS, SQL/Oracle)', periodo: '1a 10m', impacto_score: 92 },
        { empresa: 'UVA — Ciência da Computação', atuacao: 'Bacharelado + Base em Engenharia (UniCarioca)', periodo: 'Em curso', impacto_score: 90 },
        { empresa: 'EF SET Inglês C1', atuacao: 'Certificação Internacional (65/100)', periodo: 'Certificado', impacto_score: 94 }
      ],
      insight: 'Quase 4 anos combinados entre Engenharia Full-Stack (NSP Tecnologia) e Data Analytics no setor financeiro (Bradesco Financiamentos).'
    },
    {
      id: 'idiomas',
      label: 'Idiomas & Certificações',
      badge: 'SQL',
      query: `SELECT idioma, saudacao, nivel, progresso_pct
FROM ygor_idiomas
ORDER BY progresso_pct DESC;`,
      execTimeMs: 7,
      columns: ['idioma', 'saudacao', 'nivel', 'progresso_pct'],
      metricColumn: 'progresso_pct',
      rows: [
        { idioma: 'Português (BR)', saudacao: 'Olá, vamos construir!', nivel: 'Nativo', progresso_pct: 100 },
        { idioma: 'Inglês', saudacao: 'Hello, let’s build!', nivel: 'Avançado — Certificado C1 (EF SET)', progresso_pct: 92 },
        { idioma: 'Espanhol', saudacao: '¡Hola! Vamos a crear', nivel: 'Básico', progresso_pct: 45 },
        { idioma: 'Mandarim (中文)', saudacao: '你好! (Nǐ hǎo)', nivel: 'Básico (Em estudo)', progresso_pct: 38 }
      ],
      insight: 'Certificação internacional EF SET C1 em Inglês aliada ao estudo de Espanhol e Mandarim para atuação em times globais.'
    }
  ]
};
