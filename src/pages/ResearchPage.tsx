import { FaChevronRight } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { RESEARCH_ITEMS } from '../data/research';

export function ResearchPage() {
  const { t } = useLanguage();

  return (
    <div className="page-content">
      <section className="section light">
        <div className="row">
          <div className="two-col">
            <div>
              <h1 className="page-title">
                {t({ en: 'research', pt: 'pesquisa' })}
                <span className="dot">.</span>
              </h1>
              <p className="section-lead">
                {t({
                  en: 'Academic publications and recognitions.',
                  pt: 'Publicações científicas e reconhecimentos acadêmicos.',
                })}
              </p>
              <p className="section-body muted">
                {t({
                  en: 'Selected research work and academic highlights developed during my Computer Engineering degree at UFSC.',
                  pt: 'Principais trabalhos científicos e reconhecimentos conquistados ao longo da graduação em Engenharia de Computação na UFSC.',
                })}
              </p>
            </div>

            <div className="col-visual">
              <div className="hero-media-frame">
                <img
                  src="/images/research/research-hero.jpg"
                  alt="Research publications and academic work"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="row">
          <div className="header-center">
            <h3>
              {t({
                en: 'Publications & awards',
                pt: 'Publicações e reconhecimentos',
              })}
            </h3>
          </div>

          <div className="thumbs two-up">
            {RESEARCH_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="thumb-card"
              >
                <div
                  className={`thumb-media${item.coverFit === 'contain' ? ' contain' : ''}`}
                >
                  <img
                    src={item.coverImage}
                    alt={t(item.title)}
                    className="thumb-img"
                  />
                </div>
                <div className="thumb-caption">
                  <h4>{t(item.title)}</h4>
                  <p>{t(item.subtitle)}</p>
                  <span className="thumb-arrow" aria-hidden="true">
                    <FaChevronRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
