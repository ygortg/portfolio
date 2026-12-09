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
    email: 'ygort97@gmail.com',
    github: 'https://github.com/ygortg',
    linkedin: 'https://www.linkedin.com/in/ygor-torres-b46118200',
    roles: [
      'Front-end Developer',
      'Analista de Dados (SQL & SAS)',
      'Engenheiro de Interfaces',
      'Estudante de Ciência da Computação'
    ]
  },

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
    }
  ],

  /**
   * Matriz de Competências (usada tanto nos cards quanto no gráfico analítico)
   */
  skills: [
    { name: 'React.js', area: 'frontend', level: 88, icon: 'fab fa-react', color: '#61DAFB', detail: 'SPA, Hooks, Componentização e Estado' },
    { name: 'JavaScript (ES6+)', area: 'frontend', level: 90, icon: 'fab fa-js-square', color: '#F7DF1E', detail: 'DOM, Async/Await, Fetch, Arquitetura Modular' },
    { name: 'HTML5 Semântico', area: 'frontend', level: 95, icon: 'fab fa-html5', color: '#E34F26', detail: 'Acessibilidade (ARIA), SEO e Estrutura Limpa' },
    { name: 'CSS3 Avançado', area: 'frontend', level: 92, icon: 'fab fa-css3-alt', color: '#38BDF8', detail: 'Grid, Flexbox, Variáveis, Animações e Glass UI' },
    { name: 'Sass / SCSS', area: 'frontend', level: 82, icon: 'fab fa-sass', color: '#CC6699', detail: 'Mixins, Partials e Design Systems escaláveis' },
    { name: 'SQL', area: 'data', level: 88, icon: 'fas fa-database', color: '#00F59B', detail: 'Joins, CTEs, Agregações, Modelagem e KPIs' },
    { name: 'SAS', area: 'data', level: 84, icon: 'fas fa-chart-bar', color: '#38BDF8', detail: 'DATA Step, PROC SQL, PROC SUMMARY e Relatórios' },
    { name: 'Visualização & KPIs', area: 'data', level: 86, icon: 'fas fa-chart-line', color: '#FBBF24', detail: 'Storytelling com dados, Dashboards e Métricas' },
    { name: 'Node.js', area: 'tools', level: 76, icon: 'fab fa-node-js', color: '#339933', detail: 'APIs REST, Ecossistema NPM e Scripts' },
    { name: 'Git & GitHub', area: 'tools', level: 88, icon: 'fab fa-git-alt', color: '#F05032', detail: 'Versionamento, Branches, PRs e GitHub Pages' },
    { name: 'Bootstrap 5', area: 'tools', level: 85, icon: 'fab fa-bootstrap', color: '#9D7BFF', detail: 'Prototipação ágil e sistemas responsivos' }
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
      label: 'Resumo de Carreira (SAS)',
      badge: 'SAS',
      query: `PROC SQL;
  SELECT dimensao, indicador, score_impacto
  FROM ygor.perfil_profissional
  ORDER BY score_impacto DESC;
QUIT;`,
      execTimeMs: 14,
      columns: ['dimensao', 'indicador', 'score_impacto'],
      metricColumn: 'score_impacto',
      rows: [
        { dimensao: 'Experiência & Estudo', indicador: '+3 Anos em Código & Dados', score_impacto: 94 },
        { dimensao: 'Formação Acadêmica', indicador: 'Ciência da Computação', score_impacto: 92 },
        { dimensao: 'Qualidade Técnica', indicador: 'Clean Code & UI Responsiva', score_impacto: 90 },
        { dimensao: 'Visão Global', indicador: 'Português, Inglês & Mandarim', score_impacto: 85 }
      ],
      insight: 'Base acadêmica em Ciência da Computação + prática em Front-end e SAS entregam rigor lógico e acabamento visual.'
    },
    {
      id: 'idiomas',
      label: 'Idiomas & Colaboração',
      badge: 'SQL',
      query: `SELECT idioma, saudacao, nivel, progresso_pct
FROM ygor_idiomas
ORDER BY progresso_pct DESC;`,
      execTimeMs: 7,
      columns: ['idioma', 'saudacao', 'nivel', 'progresso_pct'],
      metricColumn: 'progresso_pct',
      rows: [
        { idioma: 'Português (BR)', saudacao: 'Olá, vamos construir!', nivel: 'Nativo', progresso_pct: 100 },
        { idioma: 'Inglês', saudacao: 'Hello, let’s build!', nivel: 'Comunicação Profissional', progresso_pct: 82 },
        { idioma: 'Mandarim (中文)', saudacao: '你好! (Nǐ hǎo)', nivel: 'Em estudo contínuo', progresso_pct: 38 }
      ],
      insight: 'Estudar idiomas tão distintos quanto Inglês e Mandarim reflete disciplina, curiosidade cultural e aprendizado contínuo.'
    }
  ]
};
