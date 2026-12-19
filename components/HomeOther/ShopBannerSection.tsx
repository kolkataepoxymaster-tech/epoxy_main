'use client';

import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/config/site.config';
import assets from '@/json/assets';

export function ShopBannerSection() {
  const { t } = useTranslation();

  return (
    <section className="shop">
      <div className="shop-bg">
        <img src={assets.footerAbove} alt="Epoxy Master Academy Products" />
        <div className="shop-overlay" />
      </div>
      <div className="wrap shop-content">
        {/* <h3 style={{ fontSize: '2rem' }}>{t('shop.heading')}</h3> */}
        <a
          href={SITE_CONFIG.shopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-yellow"
        >
          {t('shop.cta')}
        </a>
      </div>
    </section>
  );
}
