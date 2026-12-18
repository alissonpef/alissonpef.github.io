import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { ProjectCard } from '../components/ProjectCard';
import { useLanguage } from '../context/LanguageContext';
import { Link } from '../context/RouterContext';
import { getProjectBySlug, PROJECTS } from '../data/projects';

interface ProjectDetailPageProps {
  slug: string;
}

export function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const { t } = useLanguage();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="page-content">
        <section className="section light">
          <div className="row">
            <h1 className="page-title">404.</h1>
            <p className="section-lead">
              {t({
                en: 'Project not found.',
                pt: 'Projeto não encontrado.',
              })}
            </p>
            <div className="btn-group">
              <Link to="/portfolio" className="btn">
                <FaArrowLeft />{' '}
                {t({ en: 'Back to portfolio', pt: 'Voltar ao portfólio' })}
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const related = PROJECTS.filter((item) => item.slug !== project.slug).slice(
    0,
    3,
  );

  return (
    <div className="page-content">
      <section className="section light">
        <div className="row">
          <div style={{ marginBottom: '2.4rem' }}>
            <Link
              to="/portfolio"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                fontSize: '1.5rem',
                color: 'var(--text-secondary)',
              }}
            >
              <FaArrowLeft />{' '}
              {t({ en: 'Back to portfolio', pt: 'Voltar ao portfólio' })}
            </Link>
          </div>

          <div className="two-col">
            <div>
              <h1
                className="page-title"
                style={{ fontSize: 'clamp(3.6rem, 5vw, 5.8rem)' }}
              >
                {t(project.title)}
              </h1>

              <div className="detail-meta">
                <span>
                  <strong>
                    {t({ en: 'Organization', pt: 'Organização' })}:
                  </strong>{' '}
                  {project.organization}
                </span>
                <span>
                  <strong>{t({ en: 'Role', pt: 'Papel' })}:</strong>{' '}
                  {t(project.role)}
                </span>
                <span>
                  <strong>{t({ en: 'Year', pt: 'Ano' })}:</strong>{' '}
                  {project.year}
                </span>
              </div>

              <p className="section-body muted">{t(project.summary)}</p>

              <div className="stack-tags">
                {project.stack.map((tech) => (
                  <span key={tech} className="stack-tag">
                    {tech}
                  </span>
                ))}
              </div>

              {(project.paperUrl || project.repoUrl || project.liveUrl) && (
                <div className="btn-group">
                  {project.paperUrl && (
                    <a
                      href={project.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                    >
                      <FaExternalLinkAlt />{' '}
                      {t({ en: 'Read IEEE paper', pt: 'Ler artigo IEEE' })}
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn${project.paperUrl ? ' secondary' : ''}`}
                    >
                      <FaGithub />{' '}
                      {t({ en: 'View on GitHub', pt: 'Ver no GitHub' })}
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="col-visual">
              <div
                className={`hero-media-frame${project.coverFit === 'contain' ? ' contain' : ''}`}
              >
                <img src={project.coverImage} alt={t(project.title)} />
              </div>
            </div>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="metrics-grid">
              {project.metrics.map((metric) => (
                <div key={metric.label.en} className="metric-box">
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-label">{t(metric.label)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {project.sections.map((section, index) => (
        <section
          key={section.title.en}
          className={`section ${index % 2 === 0 ? 'dark' : 'light'}`}
        >
          <div className="row" style={{ maxWidth: '780px' }}>
            <h2 className="section-heading">{t(section.title)}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.en} className="section-body muted">
                {t(paragraph)}
              </p>
            ))}
            {section.bullets && (
              <ul className="bullet-list" style={{ marginTop: '1.6rem' }}>
                {section.bullets.map((bullet) => (
                  <li key={bullet.en}>{t(bullet)}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      <section className="section dark">
        <div className="row">
          <div className="header-center">
            <h3>
              {t({
                en: 'More from my portfolio',
                pt: 'Mais do meu portfólio',
              })}
            </h3>
          </div>

          <div className="thumbs">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
