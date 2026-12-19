'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/config/site.config';
import { ROUTES } from '@/lib/routes';
import { BranchSwitcher } from '@/ui/BranchSwitcher';
import { LanguageSwitcher } from '@/ui/LanguageSwitcher';
import Image from 'next/image';
import assets from '@/json/assets';

interface SiteHeaderProps {
  variant?: 'landing' | 'subpage';
}

export function SiteHeader({ variant = 'landing' }: SiteHeaderProps) {
  const { t } = useTranslation();

  if (variant === 'subpage') {
    return (
      <header className="cd-header">
        <div className="container">
          <Link href={ROUTES.HOME} className="cd-brand">
            <Image
              src={assets.logo}
              alt="Epoxy Master Academy Logo"
              width={120}
              height={60}
              className="site-logo"
              priority
            />
            <div>
              <h1>{SITE_CONFIG.name}</h1>
              <p>{t('site.courseTagline')}</p>
            </div>
          </Link>
          <div className="cd-actions">
            <LanguageSwitcher />
            <Link href={ROUTES.HOME} className="cd-back">
              <i className="fas fa-arrow-left" aria-hidden="true" /> {t('header.backToHome')}
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="landing-header">
      <div className="wrap header-wrap">
        <Link href={ROUTES.HOME} className="logo-group">
          <Image
            src={assets.logo}
            alt="Epoxy Master Academy Logo"
            width={120}
            height={60}
            className="site-logo"
            priority
          />
          <div className="logo-text">
            <span className="title">{SITE_CONFIG.name}</span>
            <span className="subtitle">{t('site.tagline')}</span>
          </div>
        </Link>

        <div className="nav-actions-wrapper">
          <div className="nav-group">
            {/* <a href={ROUTES.CONTACT} className="btn btn-outline">
              Careers
            </a> */}
            <BranchSwitcher />
            <LanguageSwitcher />
          </div>
          <a href="#courses" className="btn btn-dark">
            {t('header.joinCta')}
          </a>
        </div>
      </div>
    </header>
  );
}
