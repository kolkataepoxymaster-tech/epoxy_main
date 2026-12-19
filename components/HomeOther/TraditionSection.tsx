'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import assets from '@/json/assets';

const TRADITION_IMAGES: string[] = [
    assets.traditionImg1,
    assets.traditionImg2,
    assets.traditionImg4,
];

interface TraditionSectionProps {
    id?: string;
    eyebrow?: string;
    eyebrowKey?: string;
    heading?: string;
    headingKey?: string;
    placeholderLabel?: string;
    count?: number;
    items?: string[];
}

export function TraditionSection({
    id,
    eyebrow,
    eyebrowKey,
    heading,
    headingKey,
    placeholderLabel = 'Photo',
    count = TRADITION_IMAGES.length,
    items = TRADITION_IMAGES,
}: TraditionSectionProps) {
    const { t } = useTranslation();
    const gridRef = useRef<HTMLDivElement | null>(null);
    const resolvedEyebrow = eyebrowKey ? t(eyebrowKey) : eyebrow;
    const resolvedHeading = headingKey ? t(headingKey) : heading;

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
                        ? items.map((item, idx) => (
                            <div key={`${item}-${idx}`} className="video-card video-card--image">
                                <Image
                                    src={item}
                                    alt={`${resolvedHeading} ${idx + 1}`}
                                    fill
                                    sizes="(max-width: 900px) 85vw, 33vw"
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                        ))
                        : Array.from({ length: count }).map((_, idx) => (
                            <div key={idx} className="video-card">
                                <div className="video-placeholder">{placeholderLabel}</div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
}
