import { useState, type FormEvent } from 'react';
import {
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';

export function ContactPage() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio contact from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="page-content">
      <section className="section light nopad-b">
        <div className="row">
          <div className="two-col">
            <div style={{ paddingBottom: '6.4rem' }}>
              <h1 className="page-title">
                {t({ en: 'contact', pt: 'contato' })}
                <span className="dot">.</span>
              </h1>
              <p className="section-lead">
                {t({
                  en: 'Get in touch with me via social media or send me an email.',
                  pt: 'Entre em contato comigo pelas redes sociais ou envie um e-mail.',
                })}
              </p>

              <div className="contact-social-grid">
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-item"
                >
                  <span
                    className="contact-social-icon"
                    style={{ background: '#0077b5' }}
                  >
                    <FaLinkedinIn />
                  </span>
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-item"
                >
                  <span
                    className="contact-social-icon"
                    style={{ background: '#24292e' }}
                  >
                    <FaGithub />
                  </span>
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-item"
                >
                  <span
                    className="contact-social-icon"
                    style={{ background: '#e1306c' }}
                  >
                    <FaInstagram />
                  </span>
                  <span>Instagram</span>
                </a>

                <a href={PROFILE.social.email} className="contact-social-item">
                  <span
                    className="contact-social-icon"
                    style={{ background: '#333333' }}
                  >
                    <FaEnvelope />
                  </span>
                  <span>Email</span>
                </a>
              </div>
            </div>

            <div className="col-visual" style={{ alignSelf: 'end' }}>
              <img
                src="/images/about-portrait.jpg"
                alt={PROFILE.name}
                className="about-portrait"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section dark" id="contact-form">
        <div className="row">
          <h2 className="section-heading">
            {t({ en: 'Send me an email', pt: 'Envie um e-mail' })}
          </h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="contact-name">
                  {t({ en: 'Name', pt: 'Nome' })}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSent(false);
                  }}
                  placeholder={t({ en: 'Your name', pt: 'Seu nome' })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">
                  {t({ en: 'Email', pt: 'E-mail' })}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSent(false);
                  }}
                  placeholder={t({
                    en: 'you@example.com',
                    pt: 'voce@exemplo.com',
                  })}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">
                {t({ en: 'Message', pt: 'Mensagem' })}
              </label>
              <textarea
                id="contact-message"
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSent(false);
                }}
                placeholder={t({
                  en: 'Write your message here...',
                  pt: 'Escreva sua mensagem aqui...',
                })}
              />
            </div>

            <div className="form-actions">
              <div className="btn-group" style={{ marginTop: 0 }}>
                <button type="submit" className="btn">
                  {t({ en: 'Send email', pt: 'Enviar e-mail' })}
                </button>
                <button
                  type="button"
                  className="btn secondary"
                  onClick={copyEmail}
                >
                  {copied ? <FaCheck /> : <FaCopy />}{' '}
                  {copied
                    ? t({ en: 'Email copied!', pt: 'E-mail copiado!' })
                    : PROFILE.email}
                </button>
              </div>

              {sent && (
                <span className="form-feedback">
                  {t({
                    en: 'Opening your email client with the message pre-filled.',
                    pt: 'Abrindo seu cliente de e-mail com a mensagem preenchida.',
                  })}
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
