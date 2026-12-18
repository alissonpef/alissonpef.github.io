import { FaChevronUp } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { Link } from '../context/RouterContext';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <button
        type="button"
        className="back-to-top"
        onClick={scrollToTop}
        aria-label={t({ en: 'Back to top', pt: 'Voltar ao topo' })}
        title={t({ en: 'Back to top', pt: 'Voltar ao topo' })}
      >
        <FaChevronUp />
      </button>

      <div className="row footer-inner">
        <div className="footer-copy">
          <Link to="/">&copy; 2026 {PROFILE.name}</Link>
        </div>

        <nav aria-label="Footer">
          <ul className="footer-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{t(item.label)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
