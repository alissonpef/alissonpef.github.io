import { useState } from 'react';
import {
  FaBars,
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTimes,
} from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { Link, useRouter } from '../context/RouterContext';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { Logo } from './Logo';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { path } = useRouter();
  const { locale, toggleLocale, t } = useLanguage();

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <header className="site-header" id="top">
      <div className="row header-inner">
        <Link
          to="/"
          className="site-logo"
          ariaLabel={PROFILE.name}
          title={PROFILE.name}
          onClick={() => setMenuOpen(false)}
        >
          <Logo size={42} />
        </Link>

        <button
          type="button"
          className={`menu-toggle${menuOpen ? ' active' : ''}`}
          aria-label={
            menuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`site-nav${menuOpen ? ' open' : ''}`} aria-label="Main">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={isActive(item.to) ? 'active' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="header-actions">
            <ul className="social-links" aria-label="Social links">
              <li>
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <FaGithub />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <FaInstagram />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.email}
                  aria-label="Email"
                  title={PROFILE.email}
                >
                  <FaEnvelope />
                </a>
              </li>
            </ul>

            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLocale}
              aria-label={
                locale === 'pt' ? 'Switch to English' : 'Mudar para Português'
              }
              title={
                locale === 'pt' ? 'Switch to English' : 'Mudar para Português'
              }
            >
              {locale === 'pt' ? 'EN' : 'PT'}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
