import { getLanguage } from '../../utils/i18n';

// Inline SVG flags: emoji flags do not render on Windows (they show as "BR" / "US").
const BrazilFlag = () => (
  <svg viewBox="0 0 720 504" className="h-full w-full" aria-hidden="true">
    <rect width="720" height="504" fill="#009c3b" />
    <path d="M360 42 678 252 360 462 42 252Z" fill="#ffdf00" />
    <circle cx="360" cy="252" r="126" fill="#002776" />
    <path
      d="M236 268Q360 222 484 268"
      fill="none"
      stroke="#fff"
      strokeWidth="20"
    />
  </svg>
);

const STAR_ROWS = Array.from({ length: 9 }, (_, row) => {
  const cols = row % 2 === 0 ? 6 : 5;
  return Array.from({ length: cols }, (_, col) => ({
    x: (row % 2 === 0 ? 24.7 : 49.4) + col * 49.4,
    y: 21 + row * 21,
  }));
}).flat();

const UsaFlag = () => (
  <svg viewBox="0 0 741 390" className="h-full w-full" aria-hidden="true">
    <rect width="741" height="390" fill="#fff" />
    {Array.from({ length: 7 }, (_, i) => (
      <rect key={i} y={i * 60} width="741" height="30" fill="#b22234" />
    ))}
    <rect width="296.4" height="210" fill="#3c3b6e" />
    {STAR_ROWS.map((star, i) => (
      <circle key={i} cx={star.x} cy={star.y} r="9" fill="#fff" />
    ))}
  </svg>
);

const setLanguage = (lang: 'pt' | 'en') => {
  if (getLanguage() === lang) return;
  localStorage.setItem('language', lang);
  window.location.reload();
};

const FlagButton = ({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    title={label}
    aria-label={label}
    aria-pressed={active}
    className={`h-6 w-9 cursor-pointer overflow-hidden rounded-[3px] transition ${
      active
        ? 'ring-2 ring-primary ring-offset-2 ring-offset-base-100'
        : 'opacity-50 hover:opacity-100'
    }`}
  >
    {children}
  </button>
);

const LanguageSwitcher = () => {
  const current = getLanguage();
  return (
    <div className="flex items-center gap-3">
      <FlagButton
        active={current === 'pt'}
        label="Português (Brasil)"
        onClick={() => setLanguage('pt')}
      >
        <BrazilFlag />
      </FlagButton>
      <FlagButton
        active={current === 'en'}
        label="English (US)"
        onClick={() => setLanguage('en')}
      >
        <UsaFlag />
      </FlagButton>
    </div>
  );
};

export default LanguageSwitcher;
