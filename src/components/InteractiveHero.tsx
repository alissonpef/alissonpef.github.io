import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HERO_COPY, PROFILE } from '../data/profile';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function InteractiveHero() {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const visionImgRef = useRef<HTMLImageElement | null>(null);
  const coderImgRef = useRef<HTMLImageElement | null>(null);
  const leftDescRef = useRef<HTMLDivElement | null>(null);
  const rightDescRef = useRef<HTMLDivElement | null>(null);
  const leftBgRef = useRef<HTMLDivElement | null>(null);
  const rightBgRef = useRef<HTMLDivElement | null>(null);

  const [ready, setReady] = useState(false);
  const [textReady, setTextReady] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [mobileMode, setMobileMode] = useState<'split' | 'vision' | 'coder'>(
    'split',
  );

  // Entrance choreography mirroring adhamdannaway.com
  useEffect(() => {
    const t1 = window.setTimeout(() => setReady(true), 80);
    const t2 = window.setTimeout(() => setTextReady(true), 650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Mouse-move damped split interaction (Zeno's paradox damping)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let rafId: number | null = null;
    let targetX = 0.5;
    let currentX = 0.5;
    let active = false;

    const applyFrame = (normX: number) => {
      // normX in [0, 1], 0.5 is dead center
      const offset = 0.5 - normX; // positive when cursor is left
      const stageWidth = stage.clientWidth || 1040;
      const shiftPx = offset * stageWidth * 0.085;
      const splitPct = clamp(50 + offset * 108, 0, 100);
      const leftOpacity = clamp((1 - normX) * 2, 0.12, 1);
      const rightOpacity = clamp(normX * 2, 0.12, 1);

      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${shiftPx.toFixed(2)}px, 0, 0)`;
      }
      if (visionImgRef.current) {
        visionImgRef.current.style.clipPath = `inset(0 ${(100 - splitPct).toFixed(2)}% 0 0)`;
      }
      if (coderImgRef.current) {
        coderImgRef.current.style.clipPath = `inset(0 0 0 ${splitPct.toFixed(2)}%)`;
      }
      if (leftDescRef.current) {
        leftDescRef.current.style.opacity = leftOpacity.toFixed(3);
      }
      if (rightDescRef.current) {
        rightDescRef.current.style.opacity = rightOpacity.toFixed(3);
      }
      if (leftBgRef.current) {
        leftBgRef.current.style.transform = `translate3d(${(offset * stageWidth * 0.04).toFixed(2)}px, 0, 0)`;
        leftBgRef.current.style.opacity = leftOpacity.toFixed(3);
      }
      if (rightBgRef.current) {
        rightBgRef.current.style.transform = `translate3d(${(offset * stageWidth * 0.04).toFixed(2)}px, 0, 0)`;
        rightBgRef.current.style.opacity = rightOpacity.toFixed(3);
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) / 14;
      applyFrame(currentX);

      if (active || Math.abs(targetX - currentX) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onMouseEnter = (event: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      targetX = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      active = true;
      setResetting(false);
      setInteractive(true);
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      targetX = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      if (!active) {
        active = true;
        setResetting(false);
        setInteractive(true);
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMouseLeave = () => {
      active = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      currentX = 0.5;
      targetX = 0.5;
      setInteractive(false);
      setResetting(true);
      applyFrame(0.5);
    };

    // Initial 50/50 split
    applyFrame(0.5);

    stage.addEventListener('mouseenter', onMouseEnter);
    stage.addEventListener('mousemove', onMouseMove);
    stage.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      stage.removeEventListener('mouseenter', onMouseEnter);
      stage.removeEventListener('mousemove', onMouseMove);
      stage.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  const mobileSplit =
    mobileMode === 'vision' ? 100 : mobileMode === 'coder' ? 0 : 50;

  const cycleMobileMode = () => {
    setMobileMode((prev) =>
      prev === 'split' ? 'vision' : prev === 'vision' ? 'coder' : 'split',
    );
  };

  return (
    <section
      className="hero-section"
      aria-label={`${PROFILE.name} — ${t(PROFILE.role)}`}
    >
      {/* Desktop interactive stage */}
      <div className="hero-stage" ref={stageRef}>
        <div
          className={`hero-ambient left${ready ? ' ready' : ''}`}
          ref={leftBgRef}
          aria-hidden="true"
        />
        <div
          className={`hero-ambient right${ready ? ' ready' : ''}`}
          ref={rightBgRef}
          aria-hidden="true"
        />

        <div className="hero-side left">
          <div
            className={`hero-desc${textReady ? ' ready' : ''}${resetting ? ' resetting' : ''}`}
            ref={leftDescRef}
          >
            <h1>{t(HERO_COPY.left.title)}</h1>
            <p>{t(HERO_COPY.left.description)}</p>
          </div>
        </div>

        <div
          className={`hero-portrait-wrap${ready ? ' ready' : ''}${interactive ? ' interactive' : ''}${resetting ? ' resetting' : ''}`}
          ref={portraitRef}
        >
          <img
            ref={coderImgRef}
            src="/images/hero-coder.jpg"
            alt={`${PROFILE.name} — software engineer portrait`}
            className="hero-portrait-img hero-portrait-coder"
            style={{ clipPath: 'inset(0 0 0 50%)' }}
            draggable={false}
          />
          <img
            ref={visionImgRef}
            src="/images/hero-vision.jpg"
            alt={`${PROFILE.name} — AI and computer vision artistic portrait`}
            className="hero-portrait-img hero-portrait-vision"
            style={{ clipPath: 'inset(0 50% 0 0)' }}
            draggable={false}
          />
        </div>

        <div className="hero-side right">
          <div
            className={`hero-desc${textReady ? ' ready' : ''}${resetting ? ' resetting' : ''}`}
            ref={rightDescRef}
          >
            <h1>
              <span className="chevron-left">&lt;</span>
              {t(HERO_COPY.right.title)}
              <span className="chevron-right">&gt;</span>
            </h1>
            <p>{t(HERO_COPY.right.description)}</p>
          </div>
        </div>
      </div>

      {/* Mobile / tablet tap-interactive stage */}
      <div className="hero-mobile">
        <div className="hero-mobile-titles">
          <button
            type="button"
            className={mobileMode === 'coder' ? 'dimmed' : undefined}
            onClick={() =>
              setMobileMode((m) => (m === 'vision' ? 'split' : 'vision'))
            }
          >
            {t(HERO_COPY.left.title)}
          </button>
          <button
            type="button"
            className={mobileMode === 'vision' ? 'dimmed' : undefined}
            onClick={() =>
              setMobileMode((m) => (m === 'coder' ? 'split' : 'coder'))
            }
          >
            &lt;{t(HERO_COPY.right.title)}&gt;
          </button>
        </div>

        <p className="hero-mobile-sub">
          {mobileMode === 'vision'
            ? t(HERO_COPY.left.description)
            : mobileMode === 'coder'
              ? t(HERO_COPY.right.description)
              : `${PROFILE.name} · ${t(PROFILE.role)}`}
        </p>

        <div
          className="hero-mobile-face"
          onClick={cycleMobileMode}
          role="button"
          tabIndex={0}
          aria-label={t({
            en: 'Toggle portrait view',
            pt: 'Alternar visualização do retrato',
          })}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              cycleMobileMode();
            }
          }}
        >
          <img
            src="/images/hero-coder.jpg"
            alt={`${PROFILE.name} — coder portrait`}
            className="hero-mobile-coder"
            style={{ clipPath: `inset(0 0 0 ${mobileSplit}%)` }}
          />
          <img
            src="/images/hero-vision.jpg"
            alt={`${PROFILE.name} — vision artistic portrait`}
            style={{ clipPath: `inset(0 ${100 - mobileSplit}% 0 0)` }}
          />
        </div>
      </div>
    </section>
  );
}
