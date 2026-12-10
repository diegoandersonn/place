import { useEffect, useState } from 'react';
import LanguageSwitch from './components/LanguageSwitch.jsx';
import ThemeSwitch from './components/ThemeSwitch.jsx';
import { content } from './data.js';

function initialLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved in content) return saved;
  } catch {}
  return navigator.language?.startsWith('pt') ? 'pt' : 'en';
}

function Section({ id, title, children, className }) {
  return (
    <section id={id} className={['source-block', className].filter(Boolean).join(' ')}>
      {title && (
        <div className='section-heading'>
          <h2>{title}</h2>
        </div>
      )}
      {children}
    </section>
  );
}

function Timeline({ items }) {
  return (
    <ul className='post-list'>
      {items.map((item) => (
        <li key={item.title + item.period} className='post-row'>
          <span className='post-date'>{item.period}</span>
          <div>
            <h3>
              {item.title} <span className='comment'>@ {item.company}</span>
            </h3>
            <p>{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = content[lang];
  const { ui } = t;

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    try {
      localStorage.setItem('lang', lang);
    } catch {}
  }, [lang, t.htmlLang]);

  const nav = [
    { label: ui.career, href: '#career' },
    { label: ui.projects, href: '#projects' },
    { label: ui.education, href: '#education' },
    { label: ui.resume, href: t.resumeHref, external: true }
  ];

  return (
    <>
      <a className='skip-link' href='#main'>
        {ui.skip}
      </a>
      <div className='site-shell'>
        <header className='site-header'>
          <div className='site-header-row'>
            <a className='site-name' href='#'>
              diego.anderson<span aria-hidden='true'> /</span>
            </a>
            <div className='header-right'>
              <nav aria-label='Main' className='site-nav'>
                {nav.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className='switches'>
                <LanguageSwitch ui={ui} lang={lang} onChange={setLang} />
                <ThemeSwitch ui={ui} />
              </div>
            </div>
          </div>
        </header>

        <main id='main' className='site-main'>
          <div className='source-body'>
            <Section className='source-intro'>
              <div className='intro-header'>
                <img className='avatar' src='/images/diego.jpg' alt={t.name} width='96' height='96' />
                <div>
                  <p className='source-comment'>// {t.handle}</p>
                  <h1>
                    <span className='name'>{t.name}</span>
                    <span className='accent'>.</span>
                  </h1>
                  <p className='source-comment'>{t.role}</p>
                </div>
              </div>
              {t.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Section>

            <Section>
              <div className='text-links'>
                {t.links.map((link) => (
                  <a key={link.label} href={link.href} target='_blank' rel='noopener noreferrer'>
                    {link.label}
                  </a>
                ))}
              </div>
            </Section>

            <Section id='career' title={ui.career}>
              <Timeline items={t.career} />
            </Section>

            <Section id='projects' title={ui.projects}>
              <ul className='project-list'>
                {t.projects.map((project) => (
                  <li key={project.name} className='project-row'>
                    <div className='project-description'>
                      <h3>
                        <a href={t.projectHref} target='_blank' rel='noopener noreferrer'>
                          {project.name}
                        </a>
                      </h3>
                      <p>{project.description}</p>
                    </div>
                    <div className='project-metrics'>
                      {t.stack.map((tech) => (
                        <strong key={tech}>{tech}</strong>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id='skills' title={ui.skills}>
              <ul className='skill-list'>
                {t.skills.map((skill) => (
                  <li key={skill.area}>
                    <strong>{skill.area}:</strong> {skill.items}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id='education' title={ui.education}>
              <Timeline items={t.education} />
            </Section>

            <Section id='resume' title={ui.resume}>
              <p className='history-note'>
                {ui.resumeText}{' '}
                <a href={t.resumeHref} target='_blank' rel='noopener noreferrer'>
                  {ui.resumeLink} ↗
                </a>
              </p>
            </Section>
          </div>
        </main>

        <footer className='site-footer'>
          <span>Diego Anderson © {new Date().getFullYear()}</span>
          <span className='comment'>{ui.footer}</span>
        </footer>
      </div>
    </>
  );
}
