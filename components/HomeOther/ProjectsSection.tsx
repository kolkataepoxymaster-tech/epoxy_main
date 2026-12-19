'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { OUR_PROJECTS } from '@/json/academyData';
import { buildProjectUrl } from '@/lib/routes';

export function ProjectsSection() {
  const { t } = useTranslation();

  return (
    <section id="projects" className="projects-section">
      <div className="center projects-header">
        <p className="eyebrow">{t('projects.eyebrow', { defaultValue: 'OUR WORKS' })}</p>
        <h3 className="projects-heading">
          {t('projects.heading', { defaultValue: 'Explore Our Latest Projects' })}
        </h3>
      </div>

      <div className="projects-grid">
        {OUR_PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={buildProjectUrl(project.slug)}
            className="project-card"
            aria-label={project.title}
          >
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
            />

            <div className="project-card-overlay">
              <span className="project-card-title">{project.title}</span>
              <span className="project-card-plus" aria-hidden="true">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
