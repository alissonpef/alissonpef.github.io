import { InteractiveHero } from '../components/InteractiveHero';
import { ProjectCard } from '../components/ProjectCard';
import { useLanguage } from '../context/LanguageContext';
import { HERO_COPY } from '../data/profile';
import { PROJECTS } from '../data/projects';

export function HomePage() {
  const { t } = useLanguage();
  const featured = PROJECTS.filter((project) => project.featuredOnHome).slice(
    0,
    3,
  );

  return (
    <div className="page-content">
      <InteractiveHero />

      <section className="section dark">
        <div className="row">
          <div className="header-center">
            <h3>{t(HERO_COPY.latestWorkHeading)}</h3>
          </div>

          <div className="thumbs">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
