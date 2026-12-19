'use client';

import { useTranslation } from 'react-i18next';
import { LANDING_BENEFITS } from '@/json/academyData';

export function BenefitsSection() {
  const { t } = useTranslation();
  const rawBenefits = t('benefits.items', { returnObjects: true });
  const benefits = Array.isArray(rawBenefits) ? (rawBenefits as string[]) : LANDING_BENEFITS;

  return (
    <div className="workshop-benefits">
      <h3>{t('benefits.heading')}</h3>
      <ul>
        {benefits.map((benefit) => (
          <li key={benefit}>
            <i className="fas fa-check-circle" aria-hidden="true" /> {benefit}
          </li>
        ))}
      </ul>
    </div>
  );
}
