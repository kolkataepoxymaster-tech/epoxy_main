'use client';

import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/config/site.config';

export function ContactSection() {
  const { t } = useTranslation();
  const cleanPhone = SITE_CONFIG.phone.replace(/\s+/g, '');

  return (
    <section id="contact" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="contact-shell">
          <div className="contact-content">
            <p className="eyebrow" style={{ color: 'var(--accent)' }}>
              {t('contact.eyebrow')}
            </p>
            <h3 style={{ fontSize: '2rem', marginBottom: 16, color: '#fff' }}>
              {t('contact.heading')}
            </h3>
            <p style={{ opacity: 0.85, marginBottom: 24 }}>{t('contact.description')}</p>
            <div className="hero-btns contact-btns">
              <a
                className="btn btn-wa"
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-whatsapp" aria-hidden="true" /> {t('contact.chatOnWhatsapp')}
              </a>
              <a
                className="btn btn-yellow"
                href={SITE_CONFIG.serviceCallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fas fa-clipboard-list" aria-hidden="true" />{' '}
                {t('contact.requestCallback')}
              </a>
            </div>
          </div>

          <div className="contact-cards">
            <a
              className="contact-card"
              href={`https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <small>{t('contact.visitUs')}</small>
              {SITE_CONFIG.address}
            </a>
            <a className="contact-card" href={`tel:${cleanPhone}`}>
              <small>{t('contact.callUs')}</small>
              {SITE_CONFIG.phone}
            </a>
            <a className="contact-card" href={`mailto:${SITE_CONFIG.email}`}>
              <small>{t('contact.emailUs')}</small>
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
