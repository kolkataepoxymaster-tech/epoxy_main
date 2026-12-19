'use client';

import { useTranslation } from 'react-i18next';
import { FEATURED_COURSE_FALLBACK } from '@/json/academyData';
import { formatInrWithSlash } from '@/lib/validation';
import { CourseDetails } from '@/typescript/interface/course.interface';

export function CourseStickySidebar({ course }: { course: CourseDetails }) {
  const { t } = useTranslation();
  const isDefaultCourse = course.slug === FEATURED_COURSE_FALLBACK.slug;
  const displayName = isDefaultCourse ? t('featuredCourse.title') : course.name;
  const displayDuration = isDefaultCourse
    ? t('featuredCourse.durationValue')
    : course.duration;

  return (
    <aside className="cd-sticky">
      <div className="eyebrow">{t('coursePage.sidebarEyebrow')}</div>
      <div className="name">{displayName}</div>
      <div className="price">
        <span className="now">{formatInrWithSlash(course.price)}</span>
        {course.mrp > course.price && <span className="was">{formatInrWithSlash(course.mrp)}</span>}
        <span className="gst">{t('featuredCourse.gst')}</span>
      </div>
      <div className="cd-sticky-rows">
        {displayDuration && (
          <div className="cd-sticky-row">
            <span>
              <i className="far fa-clock" aria-hidden="true" /> {t('coursePage.duration')}
            </span>
            <strong>{displayDuration}</strong>
          </div>
        )}
        <div className="cd-sticky-row">
          <span>
            <i className="fas fa-certificate" aria-hidden="true" /> {t('coursePage.certificate')}
          </span>
          <strong>{t('coursePage.includedStatus')}</strong>
        </div>
        <div className="cd-sticky-row">
          <span>
            <i className="fas fa-screwdriver-wrench" aria-hidden="true" /> {t('coursePage.format')}
          </span>
          <strong>{t('coursePage.handsOn')}</strong>
        </div>
      </div>
      <p className="cd-seats">
        <i className="fas fa-fire" aria-hidden="true" /> {t('coursePage.limitedSeats')}
      </p>
    </aside>
  );
}
