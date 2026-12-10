const shared = {
  handle: '@diegoandersonn',
  name: 'Diego Anderson',
  links: [
    { label: 'github', href: 'https://github.com/diegoandersonn' },
    { label: 'linkedin', href: 'https://linkedin.com/in/diegoandersonn' },
    { label: 'email', href: 'mailto:diegoandersoncarva@gmail.com' },
    { label: 'whatsapp', href: 'https://wa.me/5513991379881' }
  ],
  projectHref: 'https://github.com/diegoandersonn',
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
      softSkills: 'soft skills',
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
          'Integro a equipe de Contabilidade do ERP, atuando em integrações contábeis e fiscais, processamento de notas fiscais, geração e validação de lotes e lançamentos contábeis, além de suporte às regras de negócio do sistema. Tive papel de destaque nas features da Reforma Tributária, desenvolvendo a contabilização dos novos impostos e a integração com o Compliance Fiscal.'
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
        name: 'site-imobiliaria',
        description:
          'TCC (projeto integrador) do IFSC, feito com mais 2 colegas: website para a Exata Administração de Bens, imobiliária da cidade de Santos.'
      }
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
    softSkills: ['comunicação', 'colaboração em equipe', 'foco em desenvolvimento contínuo']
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
      softSkills: 'soft skills',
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
          "I'm part of the ERP Accounting team, working on accounting and tax integrations, invoice processing, generation and validation of accounting batches and entries, and supporting the system's business rules. I played a key role in the Brazilian Tax Reform features, building the accounting of the new taxes and the integration with Tax Compliance."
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
        name: 'real-estate-website',
        description:
          'IFSC capstone project, built with 2 classmates: a website for Exata Administração de Bens, a real estate agency in Santos, Brazil.'
      }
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
    softSkills: ['communication', 'teamwork', 'focus on continuous growth']
  }
};
