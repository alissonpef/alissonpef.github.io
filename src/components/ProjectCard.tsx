import { FaChevronRight } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { Link } from '../context/RouterContext';
import type { ProjectItem } from '../types';

interface ProjectCardProps {
  project: ProjectItem;
  showSummary?: boolean;
}

export function ProjectCard({
  project,
  showSummary = false,
}: ProjectCardProps) {
  const { t } = useLanguage();

  return (
    <Link to={`/portfolio/${project.slug}`} className="thumb-card">
      <div
        className={`thumb-media${project.coverFit === 'contain' ? ' contain' : ''}`}
      >
        <img
          src={project.coverImage}
          alt={t(project.title)}
          className="thumb-img"
          loading="lazy"
        />
      </div>
      <div className="thumb-caption">
        <h4>{t(project.title)}</h4>
        <p className="thumb-sub">{t(project.subtitle)}</p>
        {showSummary && <p className="thumb-summary">{t(project.summary)}</p>}
        <span className="thumb-arrow" aria-hidden="true">
          <FaChevronRight />
        </span>
      </div>
    </Link>
  );
}
