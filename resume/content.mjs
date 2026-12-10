export const contacts = [
  { text: 'diegoandersoncarva@gmail.com', href: 'mailto:diegoandersoncarva@gmail.com' },
  { text: 'github.com/diegoandersonn', href: 'https://github.com/diegoandersonn' },
  { text: 'linkedin.com/in/diegoandersonn', href: 'https://linkedin.com/in/diegoandersonn' },
  { text: '(13) 99137-9881', href: 'https://wa.me/5513991379881' }
];

export const resumes = {
  pt: {
    file: 'curriculo-diego-anderson.pdf',
    lang: 'pt-BR',
    name: 'Diego Anderson',
    role: 'Desenvolvedor Fullstack',
    updated: 'Atualizado em dezembro de 2026',
    about: [
      'Desenvolvedor fullstack na <b>Senior Sistemas</b>, formado em Análise e Desenvolvimento de Sistemas pelo IFSC. Atuo na equipe de Contabilidade do ERP, com foco em <b>integrações contábeis e fiscais</b>, e tive papel de destaque nas entregas da <b>Reforma Tributária</b>.',
      'Comunicativo e focado no aprendizado contínuo, gosto de trabalhar em equipe e estou sempre em busca de novos desafios.'
    ],
    experienceName: 'Experiência',
    experiences: [
      {
        title: 'Desenvolvedor <small>@</small> Senior Sistemas',
        start: 'Set 2025',
        end: 'Atual',
        about: [
          'Desenvolvo na equipe de Contabilidade do ERP as rotinas de integração contábil dos módulos fiscais e financeiros: escrituração de notas fiscais de entrada e saída, regras de contabilização, geração e validação de lotes e lançamentos contábeis e manutenção das regras de negócio, com análise e correção de inconsistências em produção.',
          'Atuei de forma central nas features da <b>Reforma Tributária</b>, implementando a <b>contabilização dos novos tributos (IBS, CBS e IS)</b> e a <b>integração do ERP com o Compliance Fiscal</b>.',
          'Desenvolvi também a funcionalidade de <b>reprocessamento de integrações contábeis travadas</b>, um dos principais gargalos da Controladoria do ERPX, permitindo reintegrar os registros pendentes sem intervenção manual na base e reduzindo os chamados de suporte.'
        ]
      },
      {
        title: 'Estagiário (GoDev) <small>@</small> Senior Sistemas',
        start: 'Jun 2025',
        end: 'Set 2025',
        about: [
          'No GoDev, programa de estágio da Senior, apresentei projetos desenvolvidos individualmente e em equipe para os gestores de desenvolvimento da empresa, sendo avaliado e efetivado.'
        ]
      }
    ],
    projectsName: 'Projetos',
    projects: [
      'TCC (projeto integrador) do IFSC, com mais 2 colegas: website para a <a href="https://github.com/diegoandersonn/exata-frontend"><b>Exata Administração de Bens</b></a>, imobiliária de Santos, com <b>Node.js e MongoDB</b> no backend e <b>Next.js</b> no frontend.'
    ],
    skillsName: 'Habilidades',
    skills: [
      { area: 'Front-end', items: 'React, Next.js, JavaScript, TypeScript, Vite, Angular, HTML, CSS' },
      { area: 'Back-end', items: 'Java, Spring, Node.js, APIs REST, PostgreSQL, MongoDB, SQL, mensageria com RabbitMQ' },
      { area: 'ERP e domínio fiscal-contábil', items: 'integração contábil e fiscal, escrituração de notas fiscais, regras de contabilização, lotes e lançamentos contábeis, Reforma Tributária (IBS, CBS e IS), integração com o Compliance Fiscal, reprocessamento de integrações' },
      { area: 'Arquitetura e plataforma', items: 'microsserviços, Kubernetes, Argo CD, arquitetura orientada a eventos, multi-tenant' },
      { area: 'IA aplicada', items: 'desenvolvimento assistido por IA (Claude Code), agentes e MCP (Model Context Protocol)' },
      { area: 'Qualidade', items: 'code review, SonarQube, análise de logs, sustentação em produção' },
      { area: 'Práticas', items: 'Git, GitHub, Azure DevOps, metodologias ágeis, trabalho em equipe' }
    ],
    educationName: 'Formação',
    education: [
      {
        date: '2023-2026',
        title: 'Análise e Desenvolvimento de Sistemas',
        institution: 'IFSC - Instituto Federal de Santa Catarina, Campus Gaspar'
      }
    ]
  },
  en: {
    file: 'resume-diego-anderson.pdf',
    lang: 'en',
    name: 'Diego Anderson',
    role: 'Fullstack Developer',
    updated: 'Last updated: December 2026',
    about: [
      'Fullstack developer at <b>Senior Sistemas</b> with a degree in Systems Analysis and Development from IFSC. I work on the ERP Accounting team, focused on <b>accounting and tax integrations</b>, and played a key role in the <b>Brazilian Tax Reform</b> deliveries.',
      'Communicative and focused on continuous learning, I enjoy working in teams and am always looking for new challenges.'
    ],
    experienceName: 'Experience',
    experiences: [
      {
        title: 'Developer <small>@</small> Senior Sistemas',
        start: 'Sep 2025',
        end: 'Present',
        about: [
          'On the ERP Accounting team, I develop the accounting integration routines for the tax and financial modules: bookkeeping of inbound and outbound invoices, accounting posting rules, generation and validation of accounting batches and journal entries, and business rule maintenance, including analysis and fixing of production issues.',
          'Played a central role in the <b>Brazilian Tax Reform</b> features, implementing the <b>accounting of the new taxes (IBS, CBS and IS)</b> and the <b>integration between the ERP and Tax Compliance</b>.',
          'I also built the <b>reprocessing feature for stuck accounting integrations</b>, one of the main bottlenecks of the ERPX Controlling module, allowing pending records to be reintegrated without manual database intervention and reducing support tickets.'
        ]
      },
      {
        title: 'Intern (GoDev) <small>@</small> Senior Sistemas',
        start: 'Jun 2025',
        end: 'Sep 2025',
        about: [
          "In GoDev, Senior's internship program, I presented individual and team projects to the company's development managers, being evaluated and hired."
        ]
      }
    ],
    projectsName: 'Projects',
    projects: [
      'IFSC capstone project, with 2 classmates: a website for <a href="https://github.com/diegoandersonn/exata-frontend"><b>Exata Administração de Bens</b></a>, a real estate agency in Santos, using <b>Node.js and MongoDB</b> on the backend and <b>Next.js</b> on the frontend.'
    ],
    skillsName: 'Skills',
    skills: [
      { area: 'Front-end', items: 'React, Next.js, JavaScript, TypeScript, Vite, Angular, HTML, CSS' },
      { area: 'Back-end', items: 'Java, Spring, Node.js, REST APIs, PostgreSQL, MongoDB, SQL, RabbitMQ messaging' },
      { area: 'ERP and tax-accounting domain', items: 'accounting and tax integration, invoice bookkeeping, accounting posting rules, accounting batches and journal entries, Brazilian Tax Reform (IBS, CBS and IS), Tax Compliance integration, integration reprocessing' },
      { area: 'Architecture and platform', items: 'microservices, Kubernetes, Argo CD, event-driven architecture, multi-tenant' },
      { area: 'Applied AI', items: 'AI-assisted development (Claude Code), agents and MCP (Model Context Protocol)' },
      { area: 'Quality', items: 'code review, SonarQube, log analysis, production support' },
      { area: 'Practices', items: 'Git, GitHub, Azure DevOps, agile methodologies, teamwork' }
    ],
    educationName: 'Education',
    education: [
      {
        date: '2023-2026',
        title: 'Systems Analysis and Development',
        institution: 'IFSC - Instituto Federal de Santa Catarina, Gaspar'
      }
    ]
  }
};
