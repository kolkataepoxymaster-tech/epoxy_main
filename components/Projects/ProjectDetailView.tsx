'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/lib/routes';
import { ProjectItem } from '@/typescript/interface/project.interface';
import CurtainLoader from '@/ui/CurtainLoader';

interface ProjectDetailViewProps {
  project: ProjectItem;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const { t } = useTranslation();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const imageCount = project.images.length;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % imageCount));
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + imageCount) % imageCount));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, imageCount]);

  return (
    <main className="project-detail-page">
      <CurtainLoader />
      <section className="project-detail-hero">
        <div className="container">
          <div className="project-detail-grid">
            <div className="project-detail-info">
              <span className="project-category-pill">{project.category}</span>
              <h1>{project.title}</h1>
              <p className="project-summary">{project.summary}</p>

              <div className="project-meta-grid">
                <div className="project-meta-card">
                  <span className="meta-label">
                    {t('projects.locationLabel', { defaultValue: 'Location' })}
                  </span>
                  <strong>{project.location}</strong>
                </div>
                <div className="project-meta-card">
                  <span className="meta-label">
                    {t('projects.areaLabel', { defaultValue: 'Area Coated' })}
                  </span>
                  <strong>{project.area}</strong>
                </div>
                <div className="project-meta-card">
                  <span className="meta-label">
                    {t('projects.systemLabel', { defaultValue: 'System Used' })}
                  </span>
                  <strong>{project.systemUsed}</strong>
                </div>
                <div className="project-meta-card">
                  <span className="meta-label">
                    {t('projects.durationLabel', { defaultValue: 'Duration' })}
                  </span>
                  <strong>{project.duration}</strong>
                </div>
              </div>
            </div>

            <div className="project-highlights-card">
              <h3>
                {t('projects.highlightsTitle', { defaultValue: 'Project Highlights' })}
              </h3>
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>
                    <i className="fas fa-check-circle" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <Link href={ROUTES.COURSE} className="btn btn-dark project-detail-cta">
                {t('projects.enrollCta', { defaultValue: 'Enroll in Masterclass' })}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="project-gallery-showcase">
        <div className="container">
          <div className="center project-gallery-head">
            <p className="eyebrow">
              {t('projects.detailEyebrow', {
                defaultValue: 'SHOWCASING SMILES AND SUCCESSFUL SPACES',
              })}
            </p>
            <h2>
              {t('projects.detailHeading', {
                defaultValue: 'Real results. Real smiles. Real transformations.',
              })}
            </h2>
          </div>

          <div className="project-gallery-grid">
            {project.images.map((imgSrc, idx) => (
              <button
                key={`${imgSrc}-${idx}`}
                type="button"
                className="project-gallery-tile"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${project.title} photo ${idx + 1}`}
              >
                <Image
                  src={imgSrc}
                  alt={`${project.title} ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="project-lightbox-close"
            aria-label="Close preview"
            onClick={() => setLightboxIndex(null)}
          >
            <i className="fas fa-times" aria-hidden="true" />
          </button>

          {imageCount > 1 && (
            <button
              type="button"
              className="project-lightbox-nav prev"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + imageCount) % imageCount);
              }}
            >
              &#10094;
            </button>
          )}

          <div className="project-lightbox-frame" onClick={(event) => event.stopPropagation()}>
            <Image
              src={project.images[lightboxIndex]}
              alt={`${project.title} ${lightboxIndex + 1}`}
              fill
              sizes="90vw"
              style={{ objectFit: 'contain' }}
            />
          </div>

          {imageCount > 1 && (
            <button
              type="button"
              className="project-lightbox-nav next"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % imageCount);
              }}
            >
              &#10095;
            </button>
          )}
        </div>
      )}
    </main>
  );
}
