'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useFeaturedCourseQuery } from '@/services/api/course/course.hooks';
import { FEATURED_COURSE_FALLBACK } from '@/json/academyData';
import { ROUTES } from '@/lib/routes';
import { formatInrWithSlash } from '@/lib/validation';

export function FeaturedCourseSection() {
  const { t } = useTranslation();
  const { data } = useFeaturedCourseQuery();
  const course = data || FEATURED_COURSE_FALLBACK;
  const isDefaultCourse = course.slug === FEATURED_COURSE_FALLBACK.slug;

  const rawHighlights = t('featuredCourse.highlights', { returnObjects: true });
  const rawTopics = t('featuredCourse.topics', { returnObjects: true });

  const highlights =
    isDefaultCourse && Array.isArray(rawHighlights)
      ? (rawHighlights as string[])
      : course.highlights;
  const allTopics =
    isDefaultCourse && Array.isArray(rawTopics) ? (rawTopics as string[]) : course.included;

  const visibleTopics = allTopics.slice(0, 8);
  const extraCount = Math.max(0, allTopics.length - visibleTopics.length);

  const displayTitle = isDefaultCourse ? t('featuredCourse.title') : course.name;
  const displayBadge = isDefaultCourse
    ? t('featuredCourse.badge')
    : course.kicker.toUpperCase();
  const displayDuration = isDefaultCourse
    ? t('featuredCourse.durationValue')
    : course.duration;

  return (
    <div className="featured-course-card">
      <div className="fc-header">
        <span className="fc-badge">{displayBadge}</span>
        <h3 className="fc-title">{displayTitle}</h3>

        <div className="fc-pricing">
          {course.mrp > course.price && (
            <span className="fc-old-price">{formatInrWithSlash(course.mrp)}</span>
          )}
          <span className="fc-new-price">{formatInrWithSlash(course.price)}</span>
          <span className="fc-gst">{t('featuredCourse.gst')}</span>
        </div>

        <div className="fc-duration">
          <strong>{t('featuredCourse.durationLabel')}</strong> {displayDuration}
        </div>
      </div>

      <div className="fc-body">
        <div className="fc-section">
          <h4 className="fc-section-title">{t('featuredCourse.planHighlights')}</h4>
          <ul className="fc-list highlight-list">
            {highlights.map((item) => (
              <li key={item}>➤ {item}</li>
            ))}
          </ul>
        </div>

        <div className="fc-section">
          <h4 className="fc-section-title">{t('featuredCourse.topicsTitle')}</h4>
          <ul className="fc-list topic-list">
            {visibleTopics.map((topic) => (
              <li key={topic}>
                <span className="check-icon">✓</span>
                <span>{topic}</span>
              </li>
            ))}
            {extraCount > 0 && (
              <li className="more-topics">
                <Link href={ROUTES.COURSE} className="more-topics-link">
                  {t('featuredCourse.moreTopics', { count: extraCount })}
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="fc-footer">
        <Link href={ROUTES.COURSE} className="btn fc-btn-view">
          {t('featuredCourse.viewCourse')}
        </Link>
      </div>
    </div>
  );
}
