import { getLanguage } from '../../utils/i18n';

type Lang = 'pt' | 'en';

const OPTIONS: { value: Lang; label: string; title: string }[] = [
  { value: 'pt', label: 'PT', title: 'Português (Brasil)' },
  { value: 'en', label: 'EN', title: 'English' },
];

const setLanguage = (lang: Lang) => {
  if (getLanguage() === lang) return;
  localStorage.setItem('language', lang);
  window.location.reload();
};

// Compact segmented control: two short labels, the active one highlighted.
const LanguageSwitcher = () => {
  const current = getLanguage();
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-base-content/10 bg-base-100/40 p-0.5"
    >
      {OPTIONS.map((option) => {
        const active = current === option.value;
        return (
          <button
            key={option.value}
            type="button"
            title={option.title}
            aria-label={option.title}
            aria-pressed={active}
            onClick={() => setLanguage(option.value)}
            className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors ${
              active
                ? 'bg-primary text-primary-content'
                : 'text-base-content/60 hover:text-base-content'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
