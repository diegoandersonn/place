const shared = {
  handle: '@diegoandersonn',
  name: 'Diego Anderson',
  links: [
    { label: 'github', href: 'https://github.com/diegoandersonn' },
    { label: 'linkedin', href: 'https://linkedin.com/in/diegoandersonn' },
    { label: 'email', href: 'mailto:diegoandersoncarva@gmail.com' },
    { label: 'whatsapp', href: 'https://wa.me/5513991379881' }
  ],
  projectHref: 'https://github.com/diegoandersonn/exata-frontend',
  stack: ['Next.js', 'Node.js', 'MongoDB']
};

export const content = {
  pt: {
    ...shared,
    htmlLang: 'pt-BR',
    resumeHref: '/curriculo-diego-anderson.pdf',
    role: 'Desenvolvedor de Software Fullstack',
    intro: [
      'Sou um desenvolvedor fullstack na Senior Sistemas e formado em Análise e Desenvolvimento de Sistemas pelo IFSC. Sou comunicativo e focado no aprendizado contínuo.',
      'Gosto de trabalhar em equipe, estou sempre em busca de novos desafios e de oportunidades para aplicar e expandir meus conhecimentos em programação.'
    ],
    ui: {
      skip: 'Pular para o conteúdo',
      career: 'carreira',
      projects: 'projetos',
      education: 'formação',
      skills: 'habilidades',
      theme: 'tema:',
      themes: { system: 'sistema', light: 'claro', dark: 'escuro' },
      language: 'idioma:',
      resume: 'currículo',
      resumeText: 'Prefere o currículo em PDF?',
      resumeLink: 'abrir currículo (pdf)',
      footer: 'baseado em arthurfiorette/place'
    },
    career: [
      {
        title: 'Desenvolvedor',
        company: 'Senior Sistemas',
        period: 'set 2025 - atual',
        description:
          'Desenvolvo na equipe de Contabilidade do ERP as rotinas de integração contábil dos módulos fiscais e financeiros: escrituração de notas fiscais de entrada e saída, regras de contabilização, geração e validação de lotes e lançamentos contábeis e manutenção das regras de negócio, com análise e correção de inconsistências em produção. Atuei de forma central nas features da Reforma Tributária, implementando a contabilização dos novos tributos (IBS, CBS e IS) e a integração do ERP com o Compliance Fiscal. Desenvolvi também a funcionalidade de reprocessamento de integrações contábeis travadas, um dos principais gargalos da Controladoria do ERPX, permitindo reintegrar os registros pendentes sem intervenção manual na base e reduzindo os chamados de suporte.'
      },
      {
        title: 'Estagiário (GoDev)',
        company: 'Senior Sistemas',
        period: 'jun 2025 - set 2025',
        description:
          'No GoDev, programa de estágio da Senior, apresentei projetos desenvolvidos individualmente e em equipe para os gestores de desenvolvimento da empresa, sendo avaliado e efetivado.'
      }
    ],
    projects: [
      {
        name: 'exata-frontend',
        description:
          'TCC (projeto integrador) do IFSC, feito com mais 2 colegas: website para a Exata Administração de Bens, imobiliária da cidade de Santos.'
      }
    ],
    skills: [
      { area: 'Front-end', items: 'React, Next.js, JavaScript, TypeScript, Vite, Angular, HTML, CSS' },
      { area: 'Back-end', items: 'Java, Spring, Node.js, APIs REST, PostgreSQL, MongoDB, SQL, mensageria com RabbitMQ' },
      { area: 'ERP e domínio fiscal-contábil', items: 'integração contábil e fiscal, escrituração de notas fiscais, regras de contabilização, lotes e lançamentos contábeis, Reforma Tributária (IBS, CBS e IS), integração com o Compliance Fiscal, reprocessamento de integrações' },
      { area: 'Arquitetura e plataforma', items: 'microsserviços, Kubernetes, Argo CD, arquitetura orientada a eventos, multi-tenant' },
      { area: 'IA aplicada', items: 'desenvolvimento assistido por IA (Claude Code), agentes e MCP (Model Context Protocol)' },
      { area: 'Qualidade', items: 'code review, SonarQube, análise de logs, sustentação em produção' },
      { area: 'Práticas', items: 'Git, GitHub, Azure DevOps, metodologias ágeis, trabalho em equipe' }
    ],
    education: [
      {
        title: 'Análise e Desenvolvimento de Sistemas',
        company: 'IFSC - Campus Gaspar',
        period: '2023 - 2026/1',
        description:
          'Graduado no primeiro semestre de 2026. Foi meu primeiro contato com a programação. Além das aulas, palestras e visitas técnicas ajudaram muito no meu crescimento profissional e pessoal.'
      }
    ],
  },
  en: {
    ...shared,
    htmlLang: 'en',
    resumeHref: '/resume-diego-anderson.pdf',
    role: 'Fullstack Software Developer',
    intro: [
      "I'm a fullstack developer at Senior Sistemas with a degree in Systems Analysis and Development from IFSC. I'm communicative and focused on continuous learning.",
      'I enjoy working in teams and am always looking for new challenges and opportunities to apply and expand my programming skills.'
    ],
    ui: {
      skip: 'Skip to content',
      career: 'career',
      projects: 'projects',
      education: 'education',
      skills: 'skills',
      theme: 'theme:',
      themes: { system: 'system', light: 'light', dark: 'dark' },
      language: 'language:',
      resume: 'resume',
      resumeText: 'Prefer the PDF version?',
      resumeLink: 'open resume (pdf)',
      footer: 'based on arthurfiorette/place'
    },
    career: [
      {
        title: 'Developer',
        company: 'Senior Sistemas',
        period: 'sep 2025 - present',
        description:
          'On the ERP Accounting team, I develop the accounting integration routines for the tax and financial modules: bookkeeping of inbound and outbound invoices, accounting posting rules, generation and validation of accounting batches and journal entries, and business rule maintenance, including analysis and fixing of production issues. Played a central role in the Brazilian Tax Reform features, implementing the accounting of the new taxes (IBS, CBS and IS) and the integration between the ERP and Tax Compliance. I also built the reprocessing feature for stuck accounting integrations, one of the main bottlenecks of the ERPX Controlling module, allowing pending records to be reintegrated without manual database intervention and reducing support tickets.'
      },
      {
        title: 'Intern (GoDev)',
        company: 'Senior Sistemas',
        period: 'jun 2025 - sep 2025',
        description:
          "In GoDev, Senior's internship program, I presented individual and team projects to the company's development managers, being evaluated and hired."
      }
    ],
    projects: [
      {
        name: 'exata-frontend',
        description:
          'IFSC capstone project, built with 2 classmates: a website for Exata Administração de Bens, a real estate agency in Santos, Brazil.'
      }
    ],
    skills: [
      { area: 'Front-end', items: 'React, Next.js, JavaScript, TypeScript, Vite, Angular, HTML, CSS' },
      { area: 'Back-end', items: 'Java, Spring, Node.js, REST APIs, PostgreSQL, MongoDB, SQL, RabbitMQ messaging' },
      { area: 'ERP and tax-accounting domain', items: 'accounting and tax integration, invoice bookkeeping, accounting posting rules, accounting batches and journal entries, Brazilian Tax Reform (IBS, CBS and IS), Tax Compliance integration, integration reprocessing' },
      { area: 'Architecture and platform', items: 'microservices, Kubernetes, Argo CD, event-driven architecture, multi-tenant' },
      { area: 'Applied AI', items: 'AI-assisted development (Claude Code), agents and MCP (Model Context Protocol)' },
      { area: 'Quality', items: 'code review, SonarQube, log analysis, production support' },
      { area: 'Practices', items: 'Git, GitHub, Azure DevOps, agile methodologies, teamwork' }
    ],
    education: [
      {
        title: 'Systems Analysis and Development',
        company: 'IFSC - Campus Gaspar',
        period: '2023 - 2026',
        description:
          'Graduated in the first half of 2026. It was my first contact with programming. Beyond classes, talks and technical visits greatly helped my professional and personal growth.'
      }
    ],
  }
};
