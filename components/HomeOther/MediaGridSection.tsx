'use client';

import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { toYoutubeEmbedUrl } from '@/lib/validation';

interface MediaGridSectionProps {
  id?: string;
  eyebrow?: string;
  eyebrowKey?: string;
  heading: string;
  headingKey?: string;
  subtitle?: string;
  subtitleKey?: string;
  placeholderLabel: string;
  count: number;
  items?: string[];
  type: 'video' | 'image';
  variant?: 'default' | 'master';
}

function resolveVideoEmbed(item: string): { src: string; isReel: boolean } {
  const trimmed = item.trim();
  if (trimmed.includes('facebook.com/')) {
    return {
      src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(trimmed)}&show_text=false`,
      isReel: true,
    };
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return {
      src: toYoutubeEmbedUrl(trimmed) || trimmed,
      isReel: false,
    };
  }
  return {
    src: `https://www.youtube.com/embed/${trimmed}`,
    isReel: false,
  };
}

export function MediaGridSection({
  id,
  eyebrow,
  eyebrowKey,
  heading,
  headingKey,
  subtitle,
  subtitleKey,
  placeholderLabel,
  count,
  items = [],
  type,
  variant = 'default',
}: MediaGridSectionProps) {
  const { t } = useTranslation();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const resolvedEyebrow = eyebrowKey ? t(eyebrowKey) : eyebrow;
  const resolvedHeading = headingKey ? t(headingKey) : heading;
  const resolvedSubtitle = subtitleKey ? t(subtitleKey) : subtitle;

  const scrollByCard = (direction: -1 | 1) => {
    const grid = gridRef.current;
    if (!grid) return;
    const firstCard = grid.querySelector('.video-card') as HTMLElement | null;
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

  if (variant === 'master') {
    return (
      <div className="why-videos">
        <div className="master-head">
          {resolvedEyebrow && (
            <span className="master-eyebrow">
              <i className="fas fa-microphone-lines" aria-hidden="true" /> {resolvedEyebrow}
            </span>
          )}
          <h4>{resolvedHeading}</h4>
          {resolvedSubtitle && <p>{resolvedSubtitle}</p>}
        </div>

        <div className="pro-video-wrapper" id={id}>
          <button
            type="button"
            className="video-arrow left"
            aria-label="Previous"
            onClick={() => scrollByCard(-1)}
          >
            &#10094;
          </button>
          <button
            type="button"
            className="video-arrow right"
            aria-label="Next"
            onClick={() => scrollByCard(1)}
          >
            &#10095;
          </button>

          <div className="video-grid" ref={gridRef}>
            {items.map((item, idx) => {
              const { src } = resolveVideoEmbed(item);
              return (
                <div key={`${item}-${idx}`} className="video-card">
                  <iframe
                    src={src}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    title={`${resolvedHeading} ${idx + 1}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pro-video-section" style={{ marginTop: 56 }}>
      <div className="center">
        {resolvedEyebrow && <p className="eyebrow">{resolvedEyebrow}</p>}
        <h3
          className={resolvedEyebrow ? undefined : 'sec'}
          style={{
            fontSize: resolvedEyebrow ? '1.8rem' : undefined,
            marginBottom: 32,
            color: 'var(--text)',
          }}
        >
          {resolvedHeading}
        </h3>
      </div>

      <div className="pro-video-wrapper" id={id}>
        <button
          type="button"
          className="video-arrow left"
          aria-label="Previous"
          onClick={() => scrollByCard(-1)}
        >
          &#10094;
        </button>
        <button
          type="button"
          className="video-arrow right"
          aria-label="Next"
          onClick={() => scrollByCard(1)}
        >
          &#10095;
        </button>

        <div className="pro-video-grid" ref={gridRef}>
          {items.length > 0
            ? items.map((item, idx) => {
                if (type === 'video') {
                  const { src, isReel } = resolveVideoEmbed(item);
                  return (
                    <div
                      key={`${item}-${idx}`}
                      className={`video-card ${isReel ? 'video-card--reel' : ''}`}
                    >
                      <iframe
                        src={src}
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                        title={`${resolvedHeading} ${idx + 1}`}
                      />
                    </div>
                  );
                }

                return (
                  <div key={`${item}-${idx}`} className="video-card video-card--image">
                    <img
                      src={item}
                      alt={`${resolvedHeading} ${idx + 1}`}
                      loading="lazy"
                    />
                  </div>
                );
              })
            : Array.from({ length: count }).map((_, idx) => (
                <div key={idx} className="video-card">
                  <div className="video-placeholder">
                    {type === 'video' && placeholderLabel === 'Video'
                      ? `${placeholderLabel} ${idx + 1}`
                      : placeholderLabel}
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}
