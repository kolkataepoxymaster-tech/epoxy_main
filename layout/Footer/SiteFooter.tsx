'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { FOOTER_LINKS, SOCIAL_LINKS } from '@/json/academyData';

const FOOTER_LINK_KEYS: Record<string, string> = {
  'Students Login': 'footer.links.studentsLogin',
  'About Us': 'About Us',
  'Terms of Use': 'footer.links.termsOfUse',
  Disclaimer: 'footer.links.disclaimer',
  'Privacy Policy': 'footer.links.privacyPolicy',
  'Cookie Policy': 'footer.links.cookiePolicy',
  'Refund Policy': 'footer.links.refundPolicy',
  Coverage: 'footer.links.coverage',
  Careers: 'footer.links.careers',
};

export function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer footer-new">
      <div className="footer-container">
        <div className="footer-links">
          {FOOTER_LINKS.map((item) => {
            const key = FOOTER_LINK_KEYS[item.label];
            return (
              <Link key={item.label} href={item.href}>
                {key ? t(key) : item.label}
              </Link>
            );
          })}
        </div>

        <div className="footer-social" aria-label="Follow Epoxy Master on social media">
          <span className="footer-social-title">{t('footer.followUs')}</span>
          <div className="footer-social-icons">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`footer-social-link ${item.className}`}
                aria-label={item.name}
                title={item.name}
              >
                <i className={item.iconClass} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <p className="footer-helpline">
          {t('footer.helplineLabel')} <a href="tel:+916292023336">6292023336</a>
        </p>

        <p className="copyright">{t('footer.copyright')}</p>

        <p className="trademark">{t('footer.trademark')}</p>

        <h4 className="footer-disclaimer-title">{t('footer.disclaimerTitle')}</h4>

        <p className="footer-small">{t('footer.disclaimerNote')}</p>

        <p className="footer-desc">{t('footer.disclaimerBody')}</p>

        <p className="footer-credit">
          {t('footer.rightsPrefix')}{' '}
          <a href="#" className="developer-link">
            <span className="dev-epoxy">Epoxy</span>{' '}
            <span className="dev-master">Master Team</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
