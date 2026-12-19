'use client';

import { useTranslation } from 'react-i18next';
import { FEATURED_COURSE_FALLBACK } from '@/json/academyData';
import { formatInrWithSlash } from '@/lib/validation';
import { CourseDetails } from '@/typescript/interface/course.interface';

export function CourseHero({ course }: { course: CourseDetails }) {
  const { t } = useTranslation();
  const isDefaultCourse = course.slug === FEATURED_COURSE_FALLBACK.slug;
  const discount =
    course.mrp > 0 ? Math.round((1 - course.price / course.mrp) * 100) : 0;

  const displayName = isDefaultCourse ? t('featuredCourse.title') : course.name;
  const displaySubtitle = isDefaultCourse ? t('featuredCourse.subtitle') : course.subtitle;
  const displayKicker = isDefaultCourse ? t('featuredCourse.badge') : course.kicker;
  const displayDuration = isDefaultCourse
    ? t('featuredCourse.durationValue')
    : course.duration;

  return (
    <section className="cd-hero">
      <div className="container">
        <div className="cd-hero-grid">
          <div>
            {displayKicker && (
              <span className="cd-kicker">
                <i className="fas fa-certificate" aria-hidden="true" /> {displayKicker}
              </span>
            )}
            <h2 className="cd-title">{displayName}</h2>
            <p className="cd-subtitle">{displaySubtitle}</p>
            <div className="cd-hero-meta">
              <span className="cd-rating" aria-label="Course rating">
                <span className="stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <i key={idx} className="fas fa-star" aria-hidden="true" />
                  ))}
                </span>
                <b>{course.rating}</b>
              </span>
              {displayDuration && (
                <span className="cd-hero-chip">
                  <i className="far fa-clock" aria-hidden="true" /> {displayDuration}
                </span>
              )}
              <span className="cd-hero-chip">
                <i className="fas fa-graduation-cap" aria-hidden="true" />{' '}
                {t('coursePage.certificateCompletion')}
              </span>
            </div>
          </div>

          <aside className="cd-price-card" aria-label="Course offer">
            <div className="label">{t('coursePage.enrollmentFee')}</div>
            {course.mrp > course.price && <div className="mrp">{formatInrWithSlash(course.mrp)}</div>}
            <div className="price">{formatInrWithSlash(course.price)}</div>
            <div className="gst">{t('featuredCourse.gst')}</div>
            {discount > 0 && (
              <div className="cd-off-tag">
                <i className="fas fa-tags" aria-hidden="true" /> {discount}% {t('coursePage.off')}
              </div>
            )}
            <div className="cd-limited">
              <i className="far fa-hourglass-half" aria-hidden="true" />{' '}
              {t('coursePage.limitedOffer')}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
