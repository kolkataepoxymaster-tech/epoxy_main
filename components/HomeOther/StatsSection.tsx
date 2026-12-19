'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LANDING_STATS } from '@/json/academyData';
import { StatItem } from '@/typescript/interface/course.interface';

interface ParsedStatNumber {
  prefix: string;
  target: number;
  suffix: string;
  useCommas: boolean;
}

function parseStatNumber(raw: string): ParsedStatNumber | null {
  const match = raw.match(/^(.*?)(\d[\d,]*)(.*)$/);
  if (!match) return null;
  const [, prefix, numPart, suffix] = match;
  const target = Number(numPart.replace(/,/g, ''));
  if (!Number.isFinite(target)) return null;
  return {
    prefix,
    target,
    suffix,
    useCommas: numPart.includes(','),
  };
}

function formatStatNumber(current: number, parsed: ParsedStatNumber): string {
  const rounded = Math.round(current);
  const formatted = parsed.useCommas ? rounded.toLocaleString('en-US') : String(rounded);
  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}

function AnimatedStatValue({
  value,
  shouldAnimate,
}: {
  value: string;
  shouldAnimate: boolean;
}) {
  const parsed = useMemo(() => parseStatNumber(value), [value]);
  const [displayValue, setDisplayValue] = useState<string>(value);

  useEffect(() => {
    if (!parsed) {
      setDisplayValue(value);
      return;
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayValue(value);
      return;
    }

    if (!shouldAnimate) {
      setDisplayValue(formatStatNumber(0, parsed));
      return;
    }

    let rafId = 0;
    const duration = 1800;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(formatStatNumber(parsed.target * eased, parsed));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [parsed, value, shouldAnimate]);

  return <>{displayValue}</>;
}

export function StatsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const pausedUntilRef = useRef<number>(0);
  const [inView, setInView] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);

  const rawStats = t('stats.items', { returnObjects: true });
  const stats = Array.isArray(rawStats) ? (rawStats as StatItem[]) : LANDING_STATS;

  useEffect(() => {
    const checkLoader = () => {
      setLoaderDone(document.body.style.overflow !== 'hidden');
    };
    checkLoader();

    const observer = new MutationObserver(checkLoader);
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const grid = gridRef.current;
    if (!grid) return;
    const firstCard = grid.querySelector('.stat-card') as HTMLElement | null;
    const step = (firstCard?.getBoundingClientRect().width || 240) + 12;
    grid.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const interval = setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      if (grid.matches(':hover') || grid.matches(':active')) return;
      const maxScroll = grid.scrollWidth - grid.clientWidth;
      if (maxScroll <= 0) return;
      const firstCard = grid.querySelector('.stat-card') as HTMLElement | null;
      const step = (firstCard?.getBoundingClientRect().width || 240) + 12;

      if (grid.scrollLeft >= maxScroll - 10) {
        grid.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        grid.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 3000);

    const handleScroll = () => {
      pausedUntilRef.current = Date.now() + 3000;
    };

    grid.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearInterval(interval);
      grid.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const shouldAnimate = inView && loaderDone;

  return (
    <section ref={sectionRef} className="stats-section">
      <div className="wrap">
        <div className="dark-stats-shell">
          <div className="stats-header">
            <p className="eyebrow">{t('stats.eyebrow')}</p>
            <h2 style={{ fontSize: '2.6rem' }}>{t('stats.title')}</h2>
            <p
              style={{
                maxWidth: 620,
                margin: '0 auto 32px',
                color: 'rgba(255,255,255,0.75)',
              }}
            >
              {t('stats.subtitle')}
            </p>
          </div>

          <div className="stats-wrapper">
            <button
              type="button"
              className="stats-arrow left"
              aria-label="Previous"
              onClick={() => scrollByCard(-1)}
            >
              &#10094;
            </button>
            <button
              type="button"
              className="stats-arrow right"
              aria-label="Next"
              onClick={() => scrollByCard(1)}
            >
              &#10095;
            </button>

            <div className="stats-grid" ref={gridRef}>
              {stats.map((stat) => {
                const starNote = (stat.starDescription ?? stat.shortDescription)?.trim();
                return (
                  <div key={stat.label} className="card stat stat-card">
                    <h3>
                      {stat.value === 'comments' || stat.value === '💬' ? (
                        <i className="fas fa-comments" aria-hidden="true" />
                      ) : (
                        <AnimatedStatValue value={stat.value} shouldAnimate={shouldAnimate} />
                      )}
                    </h3>
                    <h4>{stat.label}</h4>
                    <p>{stat.description}</p>
                    {starNote ? <p className="stat-star-desc">{starNote}</p> : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
