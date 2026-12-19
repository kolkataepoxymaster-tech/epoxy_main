'use client';

import { useTranslation } from 'react-i18next';

export function CourseHighlights({ highlights }: { highlights: string[] }) {
  const { t } = useTranslation();
  const rawHighlights = t('featuredCourse.highlights', { returnObjects: true });
  const localizedHighlights = Array.isArray(rawHighlights)
    ? (rawHighlights as string[])
    : highlights;
  const list = highlights.length > 0 ? localizedHighlights : highlights;

  return (
    <section className="cd-card">
      <div className="cd-section-head">
        <span className="ic">
          <i className="fas fa-star" aria-hidden="true" />
        </span>
        <h3>{t('coursePage.keyHighlights')}</h3>
      </div>
      <ul className="cd-highlights">
        {list.map((item) => (
          <li key={item}>
            <i className="fas fa-circle-check" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
