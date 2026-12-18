import { useEffect, useState } from 'react';
import { FaCodeBranch, FaGithub, FaStar } from 'react-icons/fa';
import { ProjectCard } from '../components/ProjectCard';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import type { GitHubRepo, GitHubSnapshot } from '../types';

export function PortfolioPage() {
  const { t } = useLanguage();
  const [repos, setRepos] = useState<GitHubRepo[]>([]);

  useEffect(() => {
    let cancelled = false;

    const loadRepos = async () => {
      try {
        const res = await fetch('/github-data.json');
        if (!res.ok) throw new Error('Snapshot missing');
        const snapshot = (await res.json()) as GitHubSnapshot;
        if (!cancelled) {
          setRepos(
            snapshot.repos.filter(
              (r) => !PROFILE.excludedRepos.includes(r.full_name),
            ),
          );
        }
      } catch {
        try {
          const res = await fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?type=owner&sort=updated&per_page=100`,
          );
          if (!res.ok) return;
          const live = (await res.json()) as GitHubRepo[];
          if (!cancelled) {
            setRepos(
              live.filter((r) => !PROFILE.excludedRepos.includes(r.full_name)),
            );
          }
        } catch {
          // Keep curated projects visible even offline
        }
      }
    };

    void loadRepos();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="page-content">
      <section className="section light">
        <div className="row">
          <div className="two-col">
            <div>
              <h1 className="page-title">
                {t({ en: 'portfolio', pt: 'portfólio' })}
                <span className="dot">.</span>
              </h1>
              <p className="section-lead">
                {t({
                  en: 'Check out some of my latest projects and case studies.',
                  pt: 'Confira alguns dos meus projetos e estudos de caso recentes.',
                })}
              </p>
              <p className="section-body muted">
                {t({
                  en: 'A selection of personal open-source repositories, research algorithms, and systems built for production.',
                  pt: 'Uma seleção de projetos open source, algoritmos de pesquisa e sistemas desenvolvidos para produção.',
                })}
              </p>
            </div>

            <div className="col-visual">
              <div className="portfolio-showcase-stack">
                <img
                  src="/images/projects/road-inspection.png"
                  alt="ViaSight Road Inspection GIS"
                  className="showcase-main"
                />
                <img
                  src="/images/projects/agent-memory.png"
                  alt="Memkeep Agent Memory MCP"
                  className="showcase-inset"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="row">
          <div className="thumbs">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} showSummary />
            ))}
          </div>
        </div>
      </section>

      {repos.length > 0 && (
        <section className="section light">
          <div className="row">
            <div className="header-center">
              <h3>
                {t({
                  en: 'Open source on GitHub',
                  pt: 'Repositórios públicos no GitHub',
                })}
              </h3>
            </div>

            <div className="github-list">
              {repos.map((repo) => (
                <a
                  key={repo.full_name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="github-repo-card"
                >
                  <div>
                    <h4>
                      <FaGithub /> {repo.name}
                    </h4>
                    <p>
                      {repo.description ||
                        t({
                          en: 'Public repository on GitHub.',
                          pt: 'Repositório público no GitHub.',
                        })}
                    </p>
                  </div>
                  <div className="repo-meta">
                    {repo.language && <span>{repo.language}</span>}
                    <span>
                      <FaStar style={{ marginRight: '0.4rem' }} />
                      {repo.stargazers_count}
                    </span>
                    <span>
                      <FaCodeBranch style={{ marginRight: '0.4rem' }} />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
