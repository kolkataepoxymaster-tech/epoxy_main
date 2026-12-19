'use client';

import { useTranslation } from 'react-i18next';
import { OUR_SPECIALITIES } from '@/json/academyData';

export function SpecialitiesSection() {
  const { t } = useTranslation();
  const rawItems = t('specialities.items', { returnObjects: true });
  const specialities = Array.isArray(rawItems) ? (rawItems as string[]) : OUR_SPECIALITIES;

  return (
    <div className="workshop-benefits" style={{ marginTop: 56 }}>
      <h3>{t('specialities.heading')}</h3>
      <ul>
        {specialities.map((item) => (
          <li key={item}>
            <i className="fas fa-star" style={{ color: 'var(--brand)' }} aria-hidden="true" />{' '}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
