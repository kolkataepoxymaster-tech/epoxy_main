'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
// import loaderAnimation from '@/json/assets/epoxy-master-loader-full.json';
import loaderAnimation from '@/json/assets/epoxy-master-loader.json';

const LOADER_DURATION_MS = 3000;
const FADE_DURATION_MS = 400;

export function LoaderOverlay() {
  const pathname = usePathname();
  const isProjectDetailRoute = pathname?.startsWith('/projects/') ?? false;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(!isProjectDetailRoute);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (isProjectDetailRoute) {
      setVisible(false);
      return;
    }
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible, isProjectDetailRoute]);

  useEffect(() => {
    if (isProjectDetailRoute) return;
    let cancelled = false;
    let animationInstance: { destroy: () => void } | null = null;

    import('lottie-web')
      .then((lottie) => {
        if (cancelled || !containerRef.current) return;
        animationInstance = lottie.default.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData: loaderAnimation,
        });
      })
      .catch(() => {
        // Keep loader fallback intact if Lottie initialization fails
      });

    const fadeTimer = setTimeout(() => setFading(true), LOADER_DURATION_MS);
    const removeTimer = setTimeout(
      () => setVisible(false),
      LOADER_DURATION_MS + FADE_DURATION_MS,
    );

    return () => {
      cancelled = true;
      animationInstance?.destroy();
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [isProjectDetailRoute]);

  if (!visible || isProjectDetailRoute) return null;

  return (
    <div
      role="status"
      aria-label="Loading Epoxy Master Academy"
      style={{
        position: 'fixed',
        inset: 0,
        background:
          'radial-gradient(circle at 50% 45%, rgba(255, 194, 14, 0.14), transparent 55%), linear-gradient(180deg, #121418 0%, #1c1f24 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        opacity: fading ? 0 : 1,
        transition: `opacity ${FADE_DURATION_MS}ms ease`,
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div
        ref={containerRef}
        style={{
          width: 'min(680px, 92vw)',
          aspectRatio: '3 / 1',
        }}
      />
      <p
        style={{
          marginTop: 8,
          color: 'rgba(247, 248, 250, 0.72)',
          fontSize: '0.9rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          fontWeight: 600,
        }}
      >
        Epoxy Master Academy Assam
      </p>
    </div>
  );
}
