'use client';

import { useTranslation } from 'react-i18next';
import { COURSE_PAGE_BENEFITS } from '@/json/academyData';
import { CourseDetails } from '@/typescript/interface/course.interface';

const ICON_CLASS_MAP = {
  tools: 'fas fa-screwdriver-wrench',
  layers: 'fas fa-layer-group',
  briefcase: 'fas fa-briefcase',
  shield: 'fas fa-shield-halved',
} as const;

export function CourseBenefitsAndCta({ course }: { course: CourseDetails }) {
  const { t } = useTranslation();
  const rawBenefits = t('coursePage.benefits', { returnObjects: true });
  const localizedBenefits = Array.isArray(rawBenefits)
    ? (rawBenefits as Array<{ title: string; description: string }>)
    : [];

  return (
    <>
      {course.preview && (
        <section className="cd-showcase">
          <div>
            <span className="eyebrow">{t('coursePage.previewEyebrow')}</span>
            <h3>{t('coursePage.previewHeading')}</h3>
            <p>{t('coursePage.previewSub')}</p>
            <div className="cd-showcase-meta">
              <span>
                <i className="far fa-clock" aria-hidden="true" /> {course.duration}
              </span>
              <span>
                <i className="fas fa-certificate" aria-hidden="true" /> {t('coursePage.certificate')}
              </span>
            </div>
          </div>
          <div className="cd-showcase-media">
            <div className="cd-preview-frame">
              <iframe
                src={`https://www.youtube.com/embed/${course.preview}`}
                title="Course preview"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}

      <section className="cd-benefits">
        <span className="eyebrow">{t('coursePage.whyTrainEyebrow')}</span>
        <h3>{t('coursePage.whyTrainHeading')}</h3>
        <div className="cd-benefits-grid">
          {COURSE_PAGE_BENEFITS.map((benefit, idx) => {
            const localized = localizedBenefits[idx];
            return (
              <article key={benefit.title} className="cd-benefit">
                <div className="ic">
                  <i className={ICON_CLASS_MAP[benefit.iconKey]} aria-hidden="true" />
                </div>
                <h4>{localized?.title || benefit.title}</h4>
                <p>{localized?.description || benefit.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cd-final">
        <h3>{t('coursePage.finalHeading')}</h3>
        <p>{t('coursePage.finalDesc')}</p>
      </section>
    </>
  );
}
