'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Swiper as SwiperInstance } from 'swiper';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { HERO_SLIDES, MARQUEE_STRIP } from '@/json/academyData';
import { toYoutubeEmbedUrl } from '@/lib/validation';
import { HeroSlide, HeroSlideType } from '@/typescript/interface/hero.interface';

interface HeroSectionProps {
  slides?: HeroSlide[];
}

function resolveSlideType(slide: HeroSlide): HeroSlideType {
  if (slide.type) return slide.type;
  const lower = slide.src.trim().toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    return 'youtube';
  }
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(lower)) {
    return 'video';
  }
  return 'image';
}

export function HeroSection({ slides = HERO_SLIDES }: HeroSectionProps) {
  const { t } = useTranslation();
  const translatedMarquee = t('hero.marquee', { returnObjects: true });
  const marqueeItems = Array.isArray(translatedMarquee)
    ? (translatedMarquee as string[])
    : MARQUEE_STRIP;

  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const slideCount = slides.length;
  const safeIndex = slideCount > 0 ? activeIndex % slideCount : 0;

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === safeIndex) {
        video.currentTime = 0;
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [safeIndex]);

  const handleSlideChange = (swiper: SwiperInstance) => {
    const nextIdx = swiper.realIndex;
    setActiveIndex(nextIdx);
    const nextSlide = slides[nextIdx];
    const nextType = nextSlide ? resolveSlideType(nextSlide) : 'image';
    if (nextType === 'video') {
      swiper.autoplay?.stop();
    } else if (slideCount > 1) {
      swiper.autoplay?.start();
    }
  };

  const handleVideoEnded = () => {
    const swiper = swiperRef.current;
    if (!swiper || slideCount <= 1) return;
    swiper.slideNext();
    swiper.autoplay?.start();
  };

  return (
    <section className="hero">
      <div className="hero-stage">
        <div className="hero-bg" aria-live="polite">
          <Swiper
            className="hero-swiper"
            modules={[Autoplay]}
            loop={slideCount > 1}
            speed={550}
            slidesPerView={1}
            simulateTouch
            grabCursor={slideCount > 1}
            allowTouchMove={slideCount > 1}
            autoplay={
              slideCount > 1
                ? {
                    delay: 6000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={handleSlideChange}
          >
            {slides.map((slide, idx) => {
              const isActive = idx === safeIndex;
              const type = resolveSlideType(slide);

              if (type === 'youtube') {
                const embedUrl = toYoutubeEmbedUrl(slide.src, {
                  autoplay: true,
                  mute: true,
                  playsinline: true,
                  rel: 0,
                });
                return (
                  <SwiperSlide key={slide.id} data-swiper-autoplay="15000">
                    <div className="hero-slide hero-slide--youtube">
                      {isActive && embedUrl && (
                        <iframe
                          src={embedUrl}
                          title={slide.alt || `Hero Video ${idx + 1}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      )}
                    </div>
                  </SwiperSlide>
                );
              }

              if (type === 'video') {
                return (
                  <SwiperSlide key={slide.id}>
                    <div className="hero-slide hero-slide--video">
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={slide.src}
                        autoPlay={isActive}
                        muted
                        loop={slideCount === 1}
                        playsInline
                        preload="metadata"
                        onEnded={slideCount > 1 ? handleVideoEnded : undefined}
                      />
                    </div>
                  </SwiperSlide>
                );
              }

              return (
                <SwiperSlide key={slide.id} data-swiper-autoplay="6000">
                  <div className="hero-slide hero-slide--image">
                    <picture>
                      {slide.mobileSrc && (
                        <source media="(max-width: 768px)" srcSet={slide.mobileSrc} />
                      )}
                      <img
                        src={slide.src}
                        alt={slide.alt || 'Epoxy Masterclass'}
                        draggable={false}
                      />
                    </picture>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {slideCount > 1 && (
          <>
            <button
              type="button"
              className="hero-arrow left"
              aria-label="Previous slide"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              &#10094;
            </button>
            <button
              type="button"
              className="hero-arrow right"
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
            >
              &#10095;
            </button>
          </>
        )}

        {slideCount > 1 && (
          <div className="hero-copy">
            <div className="hero-dots" role="tablist" aria-label="Hero slides">
              {slides.map((slide, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}: ${slide.alt || slide.id}`}
                    className={`hero-dot${isActive ? ' is-active' : ''}`}
                    onClick={() => swiperRef.current?.slideToLoop(idx)}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="strip">
        <div className="strip-track">
          {[0, 1].map((groupIdx) => (
            <div key={groupIdx} className="strip-group" aria-hidden={groupIdx === 1}>
              {[0, 1].map((dupIdx) =>
                marqueeItems.map((label) => (
                  <span key={`${groupIdx}-${dupIdx}-${label}`}>{label}</span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
