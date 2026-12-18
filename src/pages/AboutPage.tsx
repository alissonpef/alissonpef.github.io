import { FaDownload } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { ABOUT_COPY, EDUCATION, EXPERIENCES, PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';

export function AboutPage() {
  const { locale, t } = useLanguage();
  const { ref: storyRef, inView: storyInView } = useInView<HTMLDivElement>(0.2);

  const primaryResume = PROFILE.resume[locale];
  const secondaryResume = PROFILE.resume[locale === 'pt' ? 'en' : 'pt'];

  return (
    <div className="page-content">
      {/* 1. Intro */}
      <section className="section light">
        <div className="row">
          <div className="two-col">
            <div>
              <h1 className="page-title">
                {t(ABOUT_COPY.heading)}
                <span className="dot">.</span>
              </h1>
              <p className="section-lead">{t(ABOUT_COPY.lead)}</p>
              <p className="section-body muted">{t(ABOUT_COPY.bio)}</p>
              <div className="btn-group">
                <a
                  href={primaryResume.url}
                  download={primaryResume.fileName}
                  className="btn"
                >
                  <FaDownload /> {primaryResume.label}
                </a>
                <a
                  href={secondaryResume.url}
                  download={secondaryResume.fileName}
                  className="btn secondary"
                >
                  <FaDownload /> {secondaryResume.label}
                </a>
              </div>
            </div>

            <div className="col-visual">
              <img
                src="/images/about-portrait.jpg"
                alt={PROFILE.name}
                className="about-portrait"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Part AI & Computer Vision / Part coder pie chart */}
      <section className="section dark">
        <div className="row">
          <div className="pie-layout">
            <div className="pie-list">
              <h2>{t(ABOUT_COPY.partLeftTitle)}</h2>
              <ul>
                {ABOUT_COPY.partLeftItems.map((item) => (
                  <li key={item.en}>{t(item)}</li>
                ))}
              </ul>
            </div>

            <div className="pie-svg-wrap" aria-hidden="true">
              <svg viewBox="0 0 220 220" className="pie-svg">
                <defs>
                  <linearGradient
                    id="pie-light-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#c5c6c6" />
                    <stop offset="55%" stopColor="#bababa" />
                    <stop offset="100%" stopColor="#a9a9a9" />
                  </linearGradient>
                  <linearGradient
                    id="pie-dark-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#404040" />
                    <stop offset="60%" stopColor="#343333" />
                    <stop offset="100%" stopColor="#262626" />
                  </linearGradient>
                </defs>
                <circle cx="110" cy="110" r="100" fill="url(#pie-light-grad)" />
                <path
                  d="M110 110 L110 10 A100 100 0 0 1 140.9 205.1 Z"
                  fill="url(#pie-dark-grad)"
                />
                <line
                  x1="110"
                  y1="10"
                  x2="110"
                  y2="110"
                  stroke="#fafafa"
                  strokeWidth="2"
                />
                <line
                  x1="110"
                  y1="110"
                  x2="140.9"
                  y2="205.1"
                  stroke="#fafafa"
                  strokeWidth="2"
                />
                <text
                  x="62"
                  y="114"
                  fill="#ffffff"
                  fontSize="18"
                  fontWeight="700"
                  textAnchor="middle"
                  opacity="0.92"
                >
                  55%
                </text>
                <text
                  x="156"
                  y="114"
                  fill="#ffffff"
                  fontSize="18"
                  fontWeight="700"
                  textAnchor="middle"
                  opacity="0.92"
                >
                  45%
                </text>
              </svg>
            </div>

            <div className="pie-list">
              <h2>{t(ABOUT_COPY.partRightTitle)}</h2>
              <ul>
                {ABOUT_COPY.partRightItems.map((item) => (
                  <li key={item.en}>{t(item)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. JSON profile card + Compact Experience */}
      <section className="section light">
        <div className="row">
          <div className="two-col" style={{ alignItems: 'start' }}>
            <div className="json-card" aria-label="Profile JSON">
              <div>
                <span className="code-muted">{'{'}</span>
              </div>
              <div className="json-line">
                <span className="code-key">&quot;role&quot;</span>:{' '}
                <span className="code-str">&quot;{t(PROFILE.role)}&quot;</span>,
              </div>
              <div className="json-line">
                <span className="code-key">&quot;education&quot;</span>:{' '}
                <span className="code-str">
                  &quot;{t(EDUCATION.degree)}, UFSC&quot;
                </span>
                ,
              </div>
              <div className="json-line">
                <span className="code-key">&quot;location&quot;</span>:{' '}
                <span className="code-str">
                  &quot;{t(PROFILE.location)}&quot;
                </span>
                ,
              </div>
              <div className="json-line">
                <span className="code-key">&quot;languages&quot;</span>: [
                <span className="code-str">&quot;Python&quot;</span>,{' '}
                <span className="code-str">&quot;SQL&quot;</span>],
              </div>
              <div className="json-line">
                <span className="code-key">&quot;ai_and_vision&quot;</span>: [
                <span className="code-str">&quot;PyTorch&quot;</span>,{' '}
                <span className="code-str">&quot;OpenCV&quot;</span>,{' '}
                <span className="code-str">&quot;YOLO&quot;</span>,{' '}
                <span className="code-str">&quot;U-Net&quot;</span>,{' '}
                <span className="code-str">&quot;LLMs&quot;</span>,{' '}
                <span className="code-str">&quot;RAG&quot;</span>,{' '}
                <span className="code-str">&quot;LangChain&quot;</span>],
              </div>
              <div className="json-line">
                <span className="code-key">&quot;mlops&quot;</span>: [
                <span className="code-str">&quot;MLflow&quot;</span>,{' '}
                <span className="code-str">&quot;Docker&quot;</span>,{' '}
                <span className="code-str">&quot;GitHub Actions&quot;</span>],
              </div>
              <div className="json-line">
                <span className="code-key">&quot;backend&quot;</span>: [
                <span className="code-str">&quot;FastAPI&quot;</span>,{' '}
                <span className="code-str">&quot;Pydantic&quot;</span>,{' '}
                <span className="code-str">&quot;pytest&quot;</span>],
              </div>
              <div className="json-line">
                <span className="code-key">&quot;databases&quot;</span>: [
                <span className="code-str">&quot;PostgreSQL&quot;</span>,{' '}
                <span className="code-str">&quot;ChromaDB&quot;</span>],
              </div>
              <div className="json-line">
                <span className="code-key">&quot;tools&quot;</span>: [
                <span className="code-str">&quot;Git&quot;</span>,{' '}
                <span className="code-str">&quot;GitHub&quot;</span>,{' '}
                <span className="code-str">&quot;Linux&quot;</span>]
              </div>
              <div>
                <span className="code-muted">{'}'}</span>
              </div>
            </div>

            <div>
              <h2 className="section-heading">
                {t(ABOUT_COPY.experienceTitle)}
              </h2>
              <div className="exp-compact-list">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.period.en}`}
                    className="exp-compact-item"
                  >
                    <div className="exp-compact-top">
                      <strong>{t(exp.position)}</strong>
                      <div className="exp-compact-meta">
                        <span>{exp.company}</span>
                        <span className="exp-dot" aria-hidden="true">
                          &bull;
                        </span>
                        <span>{t(exp.period)}</span>
                      </div>
                    </div>
                    <ul className="exp-compact-bullets">
                      {exp.highlights.map((item) => (
                        <li key={item.en}>{t(item)}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="exp-compact-item">
                  <div className="exp-compact-top">
                    <strong>{t(EDUCATION.degree)}</strong>
                    <div className="exp-compact-meta">
                      <span>{t(EDUCATION.institution)}</span>
                      <span className="exp-dot" aria-hidden="true">
                        &bull;
                      </span>
                      <span>{EDUCATION.period}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. My journey (2 concise paragraphs with bold highlights + UFSC certificate) */}
      <section className="section dark" ref={storyRef}>
        <div className="row">
          <div className="two-col">
            <div className={`reveal-left${storyInView ? ' visible' : ''}`}>
              <h2 className="section-heading">{t(ABOUT_COPY.storyTitle)}</h2>
              {locale === 'pt' ? (
                <>
                  <p className="section-body muted">
                    Durante a graduação em Engenharia de Computação na UFSC
                    (2022.2 a 2026.2), recebi o{' '}
                    <a
                      href={PROFILE.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-link"
                    >
                      Certificado de Desempenho Acadêmico (índice{' '}
                      <strong>10,0</strong> em 2024.2)
                    </a>
                    . No início do curso, atuei como estagiário de pesquisa no
                    LabTeC desenvolvendo soluções interativas de realidade
                    aumentada para escolas públicas em um projeto financiado
                    pelo MCTI, e em seguida passei um ano no Quizlet criando
                    materiais de Ciência da Computação e Matemática em inglês
                    para a base global da plataforma.
                  </p>
                  <p className="section-body muted">
                    Na Global Drones, entrei como estagiário de IA e Backend e
                    evoluí para Engenheiro de IA e Visão Computacional Júnior.
                    Liderei o desenvolvimento da plataforma web de identificação
                    de cetáceos usada por biólogos (<strong>95,2%</strong>{' '}
                    Top-10 e <strong>81,3%</strong> Rank-1 com YOLO, OpenCV,
                    ConvNeXt e ChromaDB), coordenei o mapeamento automático de
                    linhas e falhas de plantio (mais de <strong>90%</strong> de
                    cobertura), conduzi o fine-tuning de YOLO e U-Net com MLflow
                    (<strong>90,1%</strong> de F1 em teste cego), fui primeiro
                    autor no SIBGRAPI 2026 (<strong>~50%</strong> menos manobras
                    de retorno do drone) e entreguei automações internas com
                    LLMs e FastAPI que economizam cerca de <strong>9 h</strong>{' '}
                    por semana.
                  </p>
                </>
              ) : (
                <>
                  <p className="section-body muted">
                    During my Computer Engineering degree at UFSC (2022.2 to
                    2026.2), I received the{' '}
                    <a
                      href={PROFILE.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-link"
                    >
                      Academic Performance Certificate (<strong>10.0</strong>{' '}
                      index in 2024.2)
                    </a>
                    . Early on, I worked as a research intern at LabTeC building
                    interactive augmented reality applications for public
                    schools in an MCTI-funded project, and then spent a year at
                    Quizlet creating Computer Science and Math study materials
                    in English for students worldwide.
                  </p>
                  <p className="section-body muted">
                    At Global Drones, I joined as an AI &amp; Backend Intern and
                    grew into a Junior AI &amp; Computer Vision Engineer. I led
                    the cetacean photo-ID web platform used by biologists (
                    <strong>95.2%</strong> Top-10 and <strong>81.3%</strong>{' '}
                    Rank-1 with YOLO, OpenCV, ConvNeXt and ChromaDB),
                    coordinated automatic crop row and gap mapping (over{' '}
                    <strong>90%</strong> coverage), fine-tuned YOLO and U-Net
                    models tracked with MLflow (<strong>90.1%</strong> F1 in
                    blind testing), first-authored a paper at SIBGRAPI 2026 (
                    <strong>~50%</strong> fewer drone turnaround maneuvers), and
                    built internal LLM and FastAPI tools saving around{' '}
                    <strong>9 h</strong> per week.
                  </p>
                </>
              )}
            </div>

            <div
              className={`col-visual reveal-right${storyInView ? ' visible' : ''}`}
            >
              <div
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-card)',
                  maxWidth: '400px',
                  margin: '0 auto',
                }}
              >
                <img
                  src="/images/original-photo.jpg"
                  alt={PROFILE.name}
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
