'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface CurtainLoaderProps {
  /** Optional manual loading override (e.g., for data/page loading) */
  isLoading?: boolean;
  /** Minimum time in ms to show the curtain on route change */
  minDuration?: number;
}

export default function CurtainLoader({
  isLoading = false,
  minDuration = 650,
}: CurtainLoaderProps) {
  const pathname = usePathname();
  const [routeTransitioning, setRouteTransitioning] = useState(true);
  const [revealing, setRevealing] = useState(false);
  const [visible, setVisible] = useState(true);

  const active = isLoading || routeTransitioning;

  useEffect(() => {
    setRouteTransitioning(true);
    setRevealing(false);
    setVisible(true);

    const revealTimer = window.setTimeout(() => {
      setRouteTransitioning(false);
    }, minDuration);

    return () => window.clearTimeout(revealTimer);
  }, [pathname, minDuration]);

  useEffect(() => {
    if (active) {
      setRevealing(false);
      setVisible(true);
      return;
    }

    setRevealing(true);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      setRevealing(false);
    }, 700);

    return () => window.clearTimeout(hideTimer);
  }, [active]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`curtain-loader${revealing ? ' is-revealing' : ''}`}
    >
      <div className="curtain-panel" />
      <div className="curtain-panel" />
      <div className="curtain-panel" />

      <div className="curtain-spinner-wrap">
        <div className="curtain-spinner" />
      </div>
    </div>
  );
}
