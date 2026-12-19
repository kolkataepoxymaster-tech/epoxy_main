'use client';

import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { WHY_TAKE_COURSE } from '@/json/academyData';

export function WhyCourseSection() {
  const { t } = useTranslation();
  const gridRef = useRef<HTMLDivElement | null>(null);

  const rawItems = t('whyCourse.items', { returnObjects: true });
  const translatedItems = Array.isArray(rawItems)
    ? (rawItems as Array<{ title: string; description: string }>)
    : [];

  const scrollByCard = (direction: -1 | 1) => {
    const grid = gridRef.current;
    if (!grid) return;
    const firstCard = grid.querySelector('.why-card') as HTMLElement | null;
    const step = (firstCard?.getBoundingClientRect().width || 280) + 16;
    const maxScroll = grid.scrollWidth - grid.clientWidth;

    if (direction === 1) {
      if (grid.scrollLeft >= maxScroll - 10) {
        grid.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        grid.scrollTo({ left: Math.min(maxScroll, grid.scrollLeft + step), behavior: 'smooth' });
      }
    } else {
      grid.scrollTo({ left: Math.max(0, grid.scrollLeft - step), behavior: 'smooth' });
    }
  };

  return (
    <div className="why-choose-us">
      <h3>{t('whyCourse.heading')}</h3>

      <div className="why-slider">
        <button
          type="button"
          className="why-arrow left"
          aria-label="Previous"
          onClick={() => scrollByCard(-1)}
        >
          &#10094;
        </button>

        <button
          type="button"
          className="why-arrow right"
          aria-label="Next"
          onClick={() => scrollByCard(1)}
        >
          &#10095;
        </button>

        <div className="why-grid" ref={gridRef}>
          {WHY_TAKE_COURSE.map((item, idx) => {
            const localized = translatedItems[idx];
            return (
              <div key={item.title} className="why-card">
                <i className={item.iconClass} aria-hidden="true" />
                <h4>{localized?.title || item.title}</h4>
                <p>{localized?.description || item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
