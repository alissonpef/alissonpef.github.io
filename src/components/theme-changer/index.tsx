import { RiMoonLine, RiSunLine } from 'react-icons/ri';
import { SanitizedThemeConfig } from '../../interfaces/sanitized-config';
import { LOCAL_STORAGE_KEY_NAME } from '../../constants';
import { skeleton } from '../../utils';
import { getLanguage } from '../../utils/i18n';
import LanguageSwitcher from '../language-switcher';

const ThemeChanger = ({
  theme,
  setTheme,
  loading,
  themeConfig,
}: {
  theme: string;
  setTheme: (theme: string) => void;
  loading: boolean;
  themeConfig: SanitizedThemeConfig;
}) => {
  const isPt = getLanguage() === 'pt';
  const themes = themeConfig.themes;
  const isDark = theme === 'dark';

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    if (!themes.includes(nextTheme)) return;
    document.querySelector('html')?.setAttribute('data-theme', nextTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem(LOCAL_STORAGE_KEY_NAME, nextTheme);
    }
    setTheme(nextTheme);
  };

  const label = isDark
    ? isPt
      ? 'Mudar para o tema claro'
      : 'Switch to light theme'
    : isPt
      ? 'Mudar para o tema escuro'
      : 'Switch to dark theme';

  return (
    <div className="card shadow-lg card-sm bg-base-100 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        {loading ? (
          <>
            {skeleton({ widthCls: 'w-20', heightCls: 'h-6' })}
            {skeleton({ widthCls: 'w-10', heightCls: 'h-10' })}
          </>
        ) : (
          <>
            <LanguageSwitcher />
            <button
              type="button"
              onClick={toggleTheme}
              title={label}
              aria-label={label}
              className="btn btn-circle btn-ghost btn-sm text-base-content/70 hover:text-base-content"
            >
              {isDark ? (
                <RiSunLine className="h-5 w-5" />
              ) : (
                <RiMoonLine className="h-5 w-5" />
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ThemeChanger;
