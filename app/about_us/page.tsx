'use client';

import { useEffect, useRef, useState, useCallback, type CSSProperties, type MouseEvent } from 'react';
import styles from './about-us.module.scss';
import PourScroller from './PourScroller';

/* Local images: D:\epoxy\public\images\test\1.jpg … 15.jpg → /images/test/N.jpg */
const image = (n: number) => `/images/test/${n}.jpg`;
const graniteBanner = '/images/Granite%20Elegance_%20Premium%20Epoxy%20Flooring_Banner.png';

const heroSlides = [
  { image: graniteBanner },
  { image: image(7) },
  { image: image(9) },
  { image: image(12) },
];

const marqueeWords = ['Epoxy flooring', 'River tables', 'Resin art', 'Metallic pigments', 'Live-edge wood', 'Surface preparation', 'Polishing', 'Safe handling'];

const stats = [
  { index: '01', label: 'Learn by making' },
  { index: '02', label: 'Practice with guidance' },
  { index: '03', label: 'Understand each material' },
  { index: '04', label: 'Finish with care' },
];

const focusCards = [
  { image: image(3),  number: '01', title: 'Epoxy flooring', text: 'Surface preparation, coating techniques, and clean, durable finishes.' },
  { image: image(7),  number: '02', title: 'River tables',   text: 'Combine natural wood and resin with control, balance, and a clear process.' },
  { image: image(11), number: '03', title: 'Resin art',      text: 'Explore pigments, pours, inclusions, and the finishing that brings them together.' },
];

const companyCards = [
  { image: image(4),  tag: 'Our academy',   title: 'Epoxy Master Academy', meta: 'Assam · India',             stat: 'Learn with clarity', statLabel: 'Our purpose' },
  { image: image(6),  tag: 'Learning',      title: 'Practical Training',   meta: 'Guided studio sessions',    stat: 'Hands-on',          statLabel: 'Our approach' },
  { image: image(10), tag: 'Community',     title: 'Makers Network',       meta: 'Assam and beyond',          stat: 'Together',          statLabel: 'Our community' },
  { image: image(13), tag: 'Materials',     title: 'Material Knowledge',  meta: 'Resin · wood · pigment',    stat: 'Know the craft',    statLabel: 'Our foundation' },
  { image: image(5),  tag: 'Safety',        title: 'Careful Practice',    meta: 'Safe handling at every stage', stat: 'Safety first',   statLabel: 'Our standard' },
  { image: image(8),  tag: 'Selected work', title: 'Studio Showcase',     meta: 'Color · form · finish',     stat: 'Creative work',    statLabel: 'Our inspiration' },
];

const process = [
  { image: image(5),  title: 'Prepare',  text: 'Clean, level, and seal the surface. Most failures start here.' },
  { image: image(2),  title: 'Mix',      text: 'Measure resin and hardener exactly and mix without trapping air.' },
  { image: image(11), title: 'Pour',     text: 'Control flow, thickness, color, and depth in each layer.' },
  { image: image(12), title: 'Cure',     text: 'Manage temperature, dust, and timing while the resin sets.' },
  { image: image(14), title: 'Polish',   text: 'Sand through the grits and finish to a clear, even gloss.' },
];

const testimonials = [
  { image: image(6),  quote: 'A clear walk-through of materials, setup, mixing, and safe handling.', name: 'Understand each stage', role: 'From preparation to pour' },
  { image: image(9),  quote: 'Time to practice with feedback so the techniques make sense in your own hands.', name: 'Learn by doing', role: 'Guided studio practice' },
  { image: image(15), quote: 'Explore resin, wood, pigment, and finishing with a practical eye for detail.', name: 'Find your direction', role: 'Develop a creative approach' },
];

const orbitCards = [
  { image: image(3),  title: 'Floor finishes',   caption: 'Color, depth, and a seamless surface' },
  { image: image(7),  title: 'River tables',     caption: 'Wood grain framed by luminous resin' },
  { image: image(9),  title: 'Statement pieces', caption: 'Furniture made to become a focal point' },
  { image: image(12), title: 'Resin objects',    caption: 'Small forms with remarkable detail' },
  { image: image(15), title: 'Creative effects', caption: 'Experiment with light and pigment' },
];

const galleryImages = [3, 7, 9, 11, 12, 14, 15, 8, 10, 13, 4, 5, 6, 2, 1];

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Arrow({ direction = 'right' }: { direction?: 'left' | 'right' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={styles.arrowIcon}>
      <path d={direction === 'right' ? 'M4 12h15m-6-6 6 6-6 6' : 'M20 12H5m6 6-6-6 6-6'} />
    </svg>
  );
}

/* Glossy 3D tilt: sets CSS variables the SCSS reads */
const tilt = (e: MouseEvent<HTMLElement>) => {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
  el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);
};
const untilt = (e: MouseEvent<HTMLElement>) => {
  const s = e.currentTarget.style;
  s.setProperty('--rx', '0deg'); s.setProperty('--ry', '0deg');
};

export default function AboutUsPage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [orbitIndex, setOrbitIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [companyIndex, setCompanyIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [companyPaused, setCompanyPaused] = useState(false);
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [quotePaused, setQuotePaused] = useState(false);
  const [processPaused, setProcessPaused] = useState(false);
  const [processIndex, setProcessIndex] = useState(0);

  const pageRef = useRef<HTMLElement>(null);
  const heroZoomRef = useRef<HTMLDivElement>(null);
  const processTouchStart = useRef<number | null>(null);

  /* autoplay helper effects */
  useEffect(() => {
    if (heroPaused || reduced()) return;
    const t = window.setInterval(() => setHeroIndex(i => (i + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(t);
  }, [heroPaused]);
  useEffect(() => {
    if (companyPaused || reduced()) return;
    const t = window.setInterval(() => setCompanyIndex(i => (i + 1) % companyCards.length), 4200);
    return () => window.clearInterval(t);
  }, [companyPaused]);
  useEffect(() => {
    if (orbitPaused || reduced()) return;
    const t = window.setInterval(() => setOrbitIndex(i => (i + 1) % orbitCards.length), 6200);
    return () => window.clearInterval(t);
  }, [orbitPaused]);
  useEffect(() => {
    if (quotePaused || reduced()) return;
    const t = window.setInterval(() => setQuoteIndex(i => (i + 1) % testimonials.length), 6000);
    return () => window.clearInterval(t);
  }, [quotePaused]);
  useEffect(() => {
    if (galleryPaused || reduced()) return;
    const t = window.setInterval(() => {
      setGalleryIndex(i => (i + 1) % galleryImages.length);
    }, 5200);
    return () => window.clearInterval(t);
  }, [galleryPaused]);
  useEffect(() => {
    if (processPaused) return;
    const timer = window.setInterval(() => {
      setProcessIndex(index => (index + 1) % process.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [processPaused]);

  /* reveal on scroll */
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const items = Array.from(page.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduced() || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add(styles.visible));
      return;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add(styles.visible); observer.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px 80px 0px' });
    items.forEach(el => {
      const bounds = el.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) el.classList.add(styles.visible);
      else observer.observe(el);
    });
    page.dataset.revealReady = 'true';
    return () => { observer.disconnect(); delete page.dataset.revealReady; };
  }, []);

  /* scroll: story parallax, hero zoom, progress bar, section parallax images */
  useEffect(() => {
    if (reduced()) return;
    const heroNode = heroZoomRef.current, pageNode = pageRef.current;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (heroNode) {
          const y = window.scrollY;
          heroNode.style.setProperty('--hero-zoom', `${1 + Math.min(y / 1400, 0.18)}`);
          heroNode.style.setProperty('--hero-shift', `${y * 0.18}px`);
        }
        if (pageNode) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          pageNode.style.setProperty('--progress', `${max > 0 ? window.scrollY / max : 0}`);
          pageNode.querySelectorAll<HTMLElement>('[data-parallax]').forEach(el => {
            const b = el.getBoundingClientRect();
            const p = (window.innerHeight - b.top) / (window.innerHeight + b.height);
            el.style.setProperty('--py', `${(p - 0.5) * -80}px`);
          });
        }
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const moveOrbit = useCallback((s: number) => setOrbitIndex(i => (i + s + orbitCards.length) % orbitCards.length), []);
  const moveGallery = useCallback((s: number) => setGalleryIndex(i => (i + s + galleryImages.length) % galleryImages.length), []);
  const moveCompany = useCallback((s: number) => setCompanyIndex(i => (i + s + companyCards.length) % companyCards.length), []);
  const moveQuote = useCallback((s: number) => setQuoteIndex(i => (i + s + testimonials.length) % testimonials.length), []);
  const moveProcess = useCallback((direction: number) => setProcessIndex(index => (index + direction + process.length) % process.length), []);

  return (
    <main className={styles.page} ref={pageRef}>
      <div className={styles.progress} aria-hidden="true" />

      {/* HERO */}
      <section id="hero" className={styles.hero} aria-label="Epoxy Master Academy"
        onMouseEnter={() => setHeroPaused(true)} onMouseLeave={() => setHeroPaused(false)}>
        <div className={styles.heroMedia} ref={heroZoomRef}>
          {heroSlides.map((slide, i) => (
            <img key={slide.image} src={slide.image} alt="Epoxy craftsmanship" loading={i === heroIndex ? 'eager' : 'lazy'} decoding="async"
              className={`${styles.heroImage} ${i === heroIndex ? styles.heroImageActive : ''}`} />
          ))}
        </div>
        <div className={styles.heroShade} />
        <div className={styles.heroGrain} />
        <div className={styles.heroGlow} />
        <div className={styles.heroSheen} />

        <div className={styles.heroContent}>
          <div className={styles.heroFooter}>
            <div className={styles.heroDots} aria-label="Hero slides">
              {heroSlides.map((s, i) => (
                <button key={s.image} aria-label={`Show slide ${i + 1}`} aria-current={i === heroIndex}
                  onClick={() => setHeroIndex(i)} className={i === heroIndex ? styles.dotActive : ''} />
              ))}
            </div>
            <span className={styles.heroCounter}>0{heroIndex + 1} <i>/</i> 0{heroSlides.length}</span>
            <a href="#story" className={styles.scrollCue}>Scroll to explore <span>↓</span></a>
          </div>
        </div>
        <div className={styles.heroStamp}><span>EST.</span><strong>EMA</strong><span>ASSAM · INDIA</span></div>
      </section>

      {/* MARQUEE */}
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[...marqueeWords, ...marqueeWords].map((w, i) => (<span key={i}>{w}<i>✳</i></span>))}
        </div>
      </div>

      <nav className={styles.sectionNav} aria-label="About page sections">
        <a href="#story">Our story</a>
        <a href="#craft">The craft</a>
        <a href="#company">The academy</a>
        <a href="#process">Process</a>
        <a href="#gallery">Selected work</a>
        <a href="#contact">Contact</a>
      </nav>

       

       

      <section id="story" className={styles.story} aria-label="Details that define quality">
        <PourScroller />
      </section>

      {/* CRAFT — glossy tilt cards */}
      <section id="craft" className={styles.craft}>
        <div className={styles.sectionHeader} data-reveal>
          <div><p className={styles.eyebrowDark}>03 / What we teach</p><h2>Many ways to shape<br /><em>the material.</em></h2></div>
          <p>Each technique has its own rhythm. We help learners understand the differences, build good habits, and find the work that inspires them.</p>
        </div>
        <div className={styles.focusGrid}>
          {focusCards.map(card => (
            <article className={`${styles.focusCard} ${styles.glossy}`} key={card.number} data-reveal onMouseMove={tilt} onMouseLeave={untilt}>
              <div className={styles.focusImage}>
                <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
                <span>{card.number}</span><span className={styles.focusArrow}>↗</span>
              </div>
              <div className={styles.focusInfo}><h3>{card.title}</h3><p>{card.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      {/* COMPANY CARDS */}
<section
  id="company"
  className={styles.company}
  onMouseEnter={() => setCompanyPaused(true)}
  onMouseLeave={() => setCompanyPaused(false)}
>
  <div className={styles.sectionHeader} data-reveal>
    <div>
      <p className={styles.eyebrowDark}>04 / The academy at a glance</p>
      <h2>A studio built<br /><em>around the craft.</em></h2>
    </div>
    <p>A closer look at our learning values: practical training, material knowledge, careful work, and a welcoming maker community.</p>
  </div>

  <div className={styles.companyCarousel}>
    <div className={styles.companyTrack}>
      {companyCards.map((card, index) => {
        const offset = (index - companyIndex + companyCards.length) % companyCards.length;
        const pos =
          offset === 0 ? styles.companyCardActive :
          offset === 1 ? styles.companyCardRight1 :
          offset === 2 ? styles.companyCardRight2 :
          offset === 3 ? styles.companyCardLeft2 :
          styles.companyCardLeft1;

        return (
          <button
            key={card.title}
            className={`${styles.companyCard} ${pos}`}
            onClick={() => setCompanyIndex(index)}
            aria-label={`View ${card.title}`}
          >
            <img src={card.image} alt="" loading="lazy" decoding="async" />
            <span className={styles.companyGlass}>
              <span className={styles.companyTag}>{card.tag}</span>
              <strong>{card.title}</strong>
              <i>{card.meta}</i>
              <span className={styles.companyStat}>
                <b>{card.stat}</b>
                <small>{card.statLabel}</small>
              </span>
            </span>
          </button>
        );
      })}
    </div>

    <div className={styles.companyControls}>
      <span className={styles.companyCounter}>
        0{companyIndex + 1} <i>/</i> 0{companyCards.length}
      </span>
      <div>
        <button aria-label="Previous company card" onClick={() => moveCompany(-1)}>
          <Arrow direction="left" />
        </button>
        <button aria-label="Next company card" onClick={() => moveCompany(1)}>
          <Arrow />
        </button>
      </div>
    </div>
  </div>
</section>

      {/* PROCESS — real sequence */}
      <section id="process" className={styles.process} aria-label="How a project goes">
        <div className={styles.processPanel} onMouseEnter={() => setProcessPaused(true)} onMouseLeave={() => setProcessPaused(false)} onFocusCapture={() => setProcessPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setProcessPaused(false); }} onTouchStart={event => { processTouchStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={event => {
          const start = processTouchStart.current;
          const end = event.changedTouches[0]?.clientX;
          if (start !== null && end !== undefined && Math.abs(end - start) > 45) moveProcess(end < start ? 1 : -1);
          processTouchStart.current = null;
        }}>
          <div className={styles.processCopy} data-reveal>
            <p className={styles.processEyebrow}>05 / How a project goes</p>
            <h2>Five stages.<br /><em>One finish.</em></h2>
            <p className={styles.processDescription}>Every project follows a considered path. Follow each stage from the first clean surface to the final polish.</p>
            <div className={styles.processProgress} style={{ '--process-index': processIndex } as CSSProperties} aria-label={`Stage ${processIndex + 1} of ${process.length}`}>
              <span>0{processIndex + 1}</span><i style={{ '--progress-width': `${((processIndex + 1) / process.length) * 100}%` } as CSSProperties} /><span>0{process.length}</span>
            </div>
          </div>
          <div className={styles.processShowcase} aria-roledescription="carousel" aria-label="Project stages">
            <article className={styles.processSlide} key={process[processIndex].title} aria-live="polite">
              <div className={styles.processSlideImage}>
                <img src={process[processIndex].image} alt={`${process[processIndex].title} stage`} loading="lazy" decoding="async" />
                <span className={styles.processSlideCount}>0{processIndex + 1} <i>/</i> 0{process.length}</span>
              </div>
              <div className={styles.processSlideCopy}>
                <span className={styles.processNum}>STAGE 0{processIndex + 1}</span>
                <h3>{process[processIndex].title}</h3>
                <p>{process[processIndex].text}</p>
              </div>
            </article>
            <button className={`${styles.processArrow} ${styles.processArrowPrev}`} aria-label="Previous process stage" onClick={() => moveProcess(-1)}><Arrow direction="left" /></button>
            <button className={`${styles.processArrow} ${styles.processArrowNext}`} aria-label="Next process stage" onClick={() => moveProcess(1)}><Arrow /></button>
            <div className={styles.processDots} aria-label="Choose a process stage">
              {process.map((step, index) => <button key={step.title} aria-label={`Show stage ${index + 1}: ${step.title}`} aria-current={processIndex === index ? 'step' : undefined} onClick={() => setProcessIndex(index)} />)}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES — parallax image */}
      <section className={styles.values}>
        <div className={styles.valuesImage}><img src={image(8)} alt="Colorful resin work" loading="lazy" decoding="async" data-parallax className={styles.parallaxImg} /></div>
        <div className={styles.valuesContent} data-reveal>
          <p className={styles.eyebrow}>06 / What matters</p>
          <h2>Made with care.<br /><em>Taught with clarity.</em></h2>
          <p>Good results come from more than a beautiful pour. They come from preparation, safe practices, material knowledge, and the patience to let each stage do its work.</p>
          <div className={styles.valueList}>
            <div><span>01</span><p><strong>Respect the material</strong><small>Understand its character before you begin.</small></p></div>
            <div><span>02</span><p><strong>Practice with purpose</strong><small>Build technique one considered step at a time.</small></p></div>
            <div><span>03</span><p><strong>Finish with intention</strong><small>Give the final details the attention they deserve.</small></p></div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className={styles.gallery}>
        <div className={styles.galleryHeader} data-reveal>
          <div><p className={styles.eyebrowDark}>07 / The possibilities</p><h2>Material becomes<br /><em>memory.</em></h2></div>
          <p>A glimpse of the forms, colors, and finishes that make epoxy such an expressive medium.</p>
        </div>
        <div className={styles.galleryTrack} onMouseEnter={() => setGalleryPaused(true)} onMouseLeave={() => setGalleryPaused(false)} onFocusCapture={() => setGalleryPaused(true)} onBlurCapture={() => setGalleryPaused(false)}>
          {[-2, -1, 0, 1, 2].map(offset => {
            const index = (galleryIndex + offset + galleryImages.length) % galleryImages.length;
            const positionClass = offset === 0 ? styles.galleryItemCenter : offset === -1 ? styles.galleryItemLeft : offset === 1 ? styles.galleryItemRight : offset === -2 ? styles.galleryItemFarLeft : styles.galleryItemFarRight;
            return (
              <button key={index} className={`${styles.galleryItem} ${positionClass}`}
                onClick={() => setGalleryIndex(index)} aria-label={`View project image ${index + 1}`} aria-current={offset === 0 ? 'true' : undefined}>
                <img src={image(galleryImages[index])} alt={`Epoxy project ${index + 1}`} loading="lazy" decoding="async" />
                <span>{String(index + 1).padStart(2, '0')} / 15</span>
              </button>
            );
          })}
        </div>
        <div className={styles.galleryControls}>
          <span>Selected work <i>—</i> 15 images</span>
          <div>
            <button aria-label="Previous images" onClick={() => moveGallery(-1)}><Arrow direction="left" /></button>
            <button aria-label="Next images" onClick={() => moveGallery(1)}><Arrow /></button>
          </div>
        </div>
      </section>

      {/* ROUND CARDS */}
      <section id="academy" className={styles.academy}>
        <div className={styles.academyIntro} data-reveal>
          <p className={styles.eyebrow}>08 / The academy</p>
          <h2>A place to learn.<br /><em>A community that makes.</em></h2>
          <p>Whether you are discovering epoxy for the first time or ready to refine your technique, we help you find a practical next step.</p>
          <a className={styles.primaryButton} href="#contact">Start a conversation <Arrow /></a>
        </div>
        <div className={styles.orbitWrap} onMouseEnter={() => setOrbitPaused(true)} onMouseLeave={() => setOrbitPaused(false)}>
          <div className={styles.orbitLabel}><span>Explore the craft</span><span>0{orbitIndex + 1} <i>/</i> 0{orbitCards.length}</span></div>
          <div className={styles.orbitStage}>
            <span className={styles.orbitRing} aria-hidden="true" />
            <div className={styles.orbitCore} aria-hidden="true"><span>EMA</span><small>THE ACADEMY</small><i>Learn · Make · Grow</i></div>
            {orbitCards.map((card, index) => {
              const angle = index * (360 / orbitCards.length);
              const orbitStyle = { '--planet-angle': `${angle}deg`, '--counter-angle': `${-angle}deg` } as CSSProperties;
              return (
                <div key={card.title} className={styles.orbitPlanet} style={orbitStyle}>
                  <button onClick={() => setOrbitIndex(index)} className={`${styles.orbitCardFace} ${orbitIndex === index ? styles.orbitCardSelected : ''}`} aria-label={`Select ${card.title}`} aria-pressed={orbitIndex === index}>
                    <img src={card.image} alt="" loading="lazy" decoding="async" />
                    <span className={styles.orbitGlass}><small>Epoxy Master Academy</small><strong>{card.title}</strong></span>
                  </button>
                </div>
              );
            })}
          </div>
          <div className={styles.orbitBottom}>
            <p>{orbitCards[orbitIndex].caption}</p>
            <div>
              <button aria-label="Previous craft" onClick={() => moveOrbit(-1)}><Arrow direction="left" /></button>
              <button aria-label="Next craft" onClick={() => moveOrbit(1)}><Arrow /></button>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING EXPERIENCE */}
      <section className={styles.voices} onMouseEnter={() => setQuotePaused(true)} onMouseLeave={() => setQuotePaused(false)}>
        <div className={styles.voicesMedia}>
          {testimonials.map((t, i) => (
            <img key={t.image} src={t.image} alt="" loading="lazy" decoding="async" className={i === quoteIndex ? styles.voicesImgActive : ''} />
          ))}
          <div className={styles.voicesShade} />
        </div>
        <div className={styles.voicesBody}>
          <p className={styles.eyebrow}>09 / The learning experience</p>
          <div key={quoteIndex} className={styles.voicesQuote}>
            <p>{testimonials[quoteIndex].quote}</p>
            <footer><strong>{testimonials[quoteIndex].name}</strong><span>{testimonials[quoteIndex].role}</span></footer>
          </div>
          <div className={styles.voicesControls}>
            <button aria-label="Previous quote" onClick={() => moveQuote(-1)}><Arrow direction="left" /></button>
            <span>0{quoteIndex + 1} <i>/</i> 0{testimonials.length}</span>
            <button aria-label="Next quote" onClick={() => moveQuote(1)}><Arrow /></button>
          </div>
        </div>
      </section>

      {/* STATEMENT — parallax + zoom */}
      <section className={styles.statement}>
        <div className={styles.statementImage}><img src={image(10)} alt="River table in finished epoxy" loading="lazy" decoding="async" data-parallax className={styles.parallaxImg} /></div>
        <div className={styles.statementShade} />
        <div className={styles.statementContent} data-reveal>
          <span>Epoxy Master Academy</span>
          <h2>Learn the craft.<br /><em>Make it yours.</em></h2>
          <a href="#contact" className={styles.textButton}>Come learn with us <span>↗</span></a>
        </div>
        <div className={styles.statementMark}>EMA</div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={styles.contact}>
        <div className={styles.contactTop} data-reveal>
          <p className={styles.eyebrowDark}>10 / Begin here</p>
          <h2>Have a project in mind<br />or a skill to <em>build?</em></h2>
          <p>We would be glad to hear what you are working on and help you find the right way to begin.</p>
          <a href="mailto:hello@epoxymasteracademy.com" className={styles.primaryButton}>hello@epoxymasteracademy.com <Arrow /></a>
        </div>
        <div className={styles.contactBottom}>
          <a className={styles.brand} href="#hero"><span className={styles.brandMark}>E</span><span>Epoxy Master<small>ACADEMY · ASSAM</small></span></a>
          <span>Crafted for curious makers.</span>
          <a href="#hero">Back to top ↑</a>
        </div>
      </section>
    </main>
  );
}
