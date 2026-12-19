'use client';

import { useTranslation } from 'react-i18next';

export function CourseTopics({
  included,
  excluded,
}: {
  included: string[];
  excluded: string[];
}) {
  const { t } = useTranslation();
  const rawTopics = t('featuredCourse.topics', { returnObjects: true });
  const localizedIncluded =
    excluded.length === 0 && Array.isArray(rawTopics) ? (rawTopics as string[]) : included;

  return (
    <section className="cd-card" aria-label="Course topics">
      <div className="cd-section-head">
        <span className="ic">
          <i className="fas fa-list-check" aria-hidden="true" />
        </span>
        <h3>{t('coursePage.whatYouGet')}</h3>
      </div>

      {localizedIncluded.length > 0 || excluded.length > 0 ? (
        excluded.length > 0 ? (
          <div className="cd-topics">
            <div className="cd-topic-col">
              <h4>
                {t('coursePage.included')}{' '}
                <span className="tag in">{t('coursePage.inCourseTag')}</span>
              </h4>
              <ul className="cd-topic-list">
                {localizedIncluded.map((topic) => (
                  <li key={topic}>
                    <i className="fas fa-check yes" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="cd-topic-col">
              <h4>
                {t('coursePage.notIncluded')}{' '}
                <span className="tag out">{t('coursePage.excludedTag')}</span>
              </h4>
              <ul className="cd-topic-list">
                {excluded.map((topic) => (
                  <li key={topic}>
                    <i className="fas fa-xmark no" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="cd-topic-col cd-topic-col--full">
            <h4>
              {t('coursePage.included')}{' '}
              <span className="tag in">{t('coursePage.inCourseTag')}</span>
            </h4>
            <ul className="cd-topic-list cd-topic-list--cols">
              {localizedIncluded.map((topic) => (
                <li key={topic}>
                  <i className="fas fa-check yes" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      ) : (
        <p className="cd-empty">{t('coursePage.emptyTopics')}</p>
      )}
    </section>
  );
}
