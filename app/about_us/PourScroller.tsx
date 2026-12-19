'use client';

import { useEffect, useRef } from 'react';
import styles from './about-us.module.scss';

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (start: number, end: number, value: number) => {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
};

export default function PourScroller() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const drumRef = useRef<HTMLImageElement>(null);
  const pivotRef = useRef<HTMLSpanElement>(null);
  const matteRef = useRef<HTMLCanvasElement>(null);
  const wetRef = useRef<HTMLCanvasElement>(null);
  const flowRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current, stage = stageRef.current, board = boardRef.current;
    const drum = drumRef.current, pivot = pivotRef.current, matte = matteRef.current;
    const wet = wetRef.current, flow = flowRef.current;
    if (!section || !stage || !board || !drum || !pivot || !matte || !wet || !flow) return;
    const base = matte.getContext('2d'), resin = wet.getContext('2d'), fx = flow.getContext('2d');
    if (!base || !resin || !fx) return;

    const edge = board.querySelector<HTMLElement>(`.${styles.pourEdge}`);
    const ripples = board.querySelector<HTMLElement>(`.${styles.pourRipples}`);
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, progress = 0, width = 0, height = 0, dpr = 1, pointerX = 0, pointerY = 0;
    let disposed = false;
    const floor = new Image();

    const paintFloor = () => {
      const size = 900;
      if (!floor.complete || !floor.naturalWidth) return;
      base.clearRect(0, 0, size, size);
      const scale = Math.max(size / floor.naturalWidth, size / floor.naturalHeight);
      const cropWidth = size / scale, cropHeight = size / scale;
      const sx = (floor.naturalWidth - cropWidth) / 2;
      const sy = (floor.naturalHeight - cropHeight) * .68;
      base.drawImage(floor, sx, sy, cropWidth, cropHeight, 0, 0, size, size);
    };

    const makeArtwork = () => {
      floor.onload = paintFloor;
      floor.src = '/images/floor_animation.png';
    };

    const resize = () => {
      width = stage.clientWidth; height = stage.clientHeight;
      dpr = Math.min(devicePixelRatio || 1, 2);
      paintFloor();
      flow.width = Math.round(width * dpr); flow.height = Math.round(height * dpr);
      fx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = matchMedia('(max-width: 820px), (max-aspect-ratio: 3/4)').matches;
      const u = mobile ? Math.min(width / 520, height / 900) : Math.min(width / 1440, height / 810);
      const bx = width / 2 + (mobile ? 0 : 150 * u), by = (mobile ? 585 : 590) * u;
      const floorWidth = (mobile ? 440 : 790) * u, floorHeight = (mobile ? 370 : 430) * u;
      const drumWidth = (mobile ? 150 : 215) * u;
      board.style.left = `${bx}px`; board.style.top = `${by}px`;
      board.style.width = `${floorWidth}px`; board.style.height = `${floorHeight}px`;
      drum.style.left = `${bx - drumWidth}px`; drum.style.top = `${(mobile ? 290 : 350) * u}px`;
      drum.style.width = `${drumWidth}px`;
      pivot.style.left = `${bx}px`; pivot.style.top = `${(mobile ? 290 : 350) * u}px`;
    };

    const drawWet = (amount: number) => {
      const size = wet.width, center = size / 2;
      resin.clearRect(0, 0, size, size);
      const radius = smooth(.2, .99, amount) * size * .98;
      if (radius < 2) return;
      const points: Array<[number, number]> = [];
      for (let i = 0; i < 150; i++) {
        const a = i / 150 * Math.PI * 2;
        const wave = 1 + .09 * Math.sin(3 * a + 1.3) + .06 * Math.sin(5 * a + 2.1) + .035 * Math.sin(9 * a + .4) + .02 * Math.sin(17 * a);
        points.push([center + Math.cos(a) * radius * wave, center + Math.sin(a) * radius * wave]);
      }
      const trace = () => { resin.beginPath(); points.forEach(([x,y],i) => i ? resin.lineTo(x,y) : resin.moveTo(x,y)); resin.closePath(); };
      trace(); resin.save(); resin.fillStyle = '#fff'; resin.fill();
      resin.globalCompositeOperation = 'source-in'; resin.drawImage(matte, 0, 0, size, size);
      resin.globalCompositeOperation = 'source-atop';
      const gx = amount * size * 1.7 - size * .35, shine = resin.createLinearGradient(gx - 110, 0, gx + 110, size * .55);
      shine.addColorStop(0, 'rgba(255,255,255,0)'); shine.addColorStop(.5, 'rgba(255,255,255,.3)'); shine.addColorStop(1, 'rgba(255,255,255,0)');
      resin.fillStyle = shine; resin.fillRect(0, 0, size, size); resin.restore();
      trace(); resin.lineWidth = 14; resin.strokeStyle = 'rgba(0,25,45,.3)'; resin.stroke();
      trace(); resin.lineWidth = 2.5; resin.strokeStyle = 'rgba(255,255,255,.78)'; resin.stroke();
    };

    const drawPour = (amount: number, now: number, unit: number) => {
      fx.clearRect(0, 0, width, height);
      if (reducedMotion.matches) return;
      const sr = stage.getBoundingClientRect(), pr = pivot.getBoundingClientRect();
      const hit = board.querySelector<HTMLElement>(`.${styles.pourHit}`);
      if (!hit) return;
      const x0 = pr.left - sr.left, y0 = pr.top - sr.top;
      const hr = hit.getBoundingClientRect();
      const x1 = hr.left + hr.width / 2 - sr.left, y1 = hr.top + hr.height / 2 - sr.top;
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
      const front = smooth(.08, .2, amount), tail = smooth(.9, 1, amount);
      if (front <= tail) return;
      const a: Array<[number,number]> = [], b: Array<[number,number]> = [];
      const n = 40;
      for (let i = 0; i <= n; i++) {
        const t = tail + (front - tail) * i / n;
        const w = (30 * Math.exp(-t * 10) + 9.5 - 3 * t + 1.6 * Math.sin(now / 240 + t * 11) * (1 - t)) * unit;
        const sway = Math.sin(now / 420 + t * 6) * 2.6 * t;
        const x = x0 + dx * t + nx * sway, y = y0 + dy * t + ny * sway;
        a.push([x + nx * w / 2, y + ny * w / 2]); b.push([x - nx * w / 2, y - ny * w / 2]);
      }
      fx.beginPath(); a.forEach(([x,y],i) => i ? fx.lineTo(x,y) : fx.moveTo(x,y));
      for (let i = b.length - 1; i >= 0; i--) fx.lineTo(b[i][0], b[i][1]);
      fx.closePath();
      const color = fx.createLinearGradient(x0 - 22 * unit, 0, x0 + 22 * unit, 0);
      color.addColorStop(0, 'rgba(8,95,120,.88)'); color.addColorStop(.3, 'rgba(60,205,210,.76)');
      color.addColorStop(.5, 'rgba(225,255,248,.95)'); color.addColorStop(.75, 'rgba(40,180,190,.74)'); color.addColorStop(1, 'rgba(6,80,115,.88)');
      fx.fillStyle = color; fx.fill();
      fx.beginPath(); a.forEach(([x,y],i) => i ? fx.lineTo(x,y) : fx.moveTo(x,y));
      fx.strokeStyle = 'rgba(255,255,255,.68)'; fx.lineWidth = 1.4; fx.stroke();
      for (let i = 0; i < 42; i++) {
        const t = tail + (front - tail) * ((now / 1100 + i * .1618) % 1);
        fx.beginPath(); fx.arc(x0 + dx * t + nx * ((i * .618 % 1 - .5) * 9 * unit), y0 + dy * t, (i % 3 ? 1.6 : 2.4) * unit, 0, Math.PI * 2);
        fx.fillStyle = i % 3 ? 'rgba(255,214,120,.96)' : 'rgba(255,246,205,.98)'; fx.fill();
      }
      if (front > .94) {
        fx.beginPath(); fx.ellipse(x1, y1, 22 * unit, 8 * unit, 0, 0, Math.PI * 2);
        fx.strokeStyle = 'rgba(214,255,247,.85)'; fx.lineWidth = 2; fx.stroke();
      }
    };

    const render = () => {
      frame = 0;
      if (disposed) return;
      const bounds = section.getBoundingClientRect();
      const scrollRange = Math.max(1, bounds.height - stage.clientHeight);
      const target = clamp(-bounds.top / scrollRange);
      progress += (target - progress) * (reducedMotion.matches ? 1 : .14);
      if (Math.abs(target - progress) < .0005) progress = target;
      const mobile = matchMedia('(max-width: 820px), (max-aspect-ratio: 3/4)').matches;
      const unit = mobile ? Math.min(width / 520, height / 900) : Math.min(width / 1440, height / 810);
      const pouring = progress > .18 && progress < .94;
      const angle = reducedMotion.matches ? 0 : 105 * smooth(.05, .2, progress) - 105 * smooth(.92, 1, progress) + (pouring ? Math.sin(performance.now() / 620) * .65 : 0);
      const lift = reducedMotion.matches ? 0 : -100 * unit * (1 - smooth(.03, .18, progress)) - 100 * unit * smooth(.94, 1, progress);
      drum.style.transform = `translateY(${lift}px) rotate(${angle}deg)`;
      const rx = 66 - 20 * smooth(.7, 1, progress) - (reducedMotion.matches ? 0 : pointerY * 4);
      const rz = -24 + 44 * progress + (reducedMotion.matches ? 0 : pointerX * 5);
      board.style.transform = `translate(-50%,-50%) perspective(1500px) rotateX(${rx}deg) rotateZ(${rz}deg) translateZ(${reducedMotion.matches ? 0 : Math.sin(performance.now() / 1100) * 5}px) scale(${1 + .07 * progress})`;
      stage.style.setProperty('--pour-progress', `${progress}`);
      stage.style.setProperty('--sheen-x', `${120 - 140 * progress + (reducedMotion.matches ? 0 : Math.sin(performance.now() / 2600) * 12)}%`);
      drawWet(reducedMotion.matches ? 1 : progress);
      const radius = smooth(.2, .99, reducedMotion.matches ? 1 : progress) * wet.width * .49;
      if (edge) { edge.style.width = `${radius * 2}px`; edge.style.height = `${radius * 2}px`; edge.style.opacity = progress > .9 && progress < .995 ? '1' : '0'; }
      if (ripples) ripples.style.opacity = !reducedMotion.matches && progress > .92 && progress < .99 ? '1' : '0';
      drawPour(progress, performance.now(), unit);
      if (bounds.bottom > 0 && bounds.top < innerHeight && !reducedMotion.matches) frame = requestAnimationFrame(render);
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const onPointer = (event: PointerEvent) => { pointerX = event.clientX / innerWidth - .5; pointerY = event.clientY / innerHeight - .5; schedule(); };
    const observer = new ResizeObserver(() => { resize(); schedule(); });
    makeArtwork(); resize(); render(); observer.observe(stage);
    addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', resize); addEventListener('resize', schedule);
    addEventListener('pointermove', onPointer, { passive: true });
    reducedMotion.addEventListener('change', schedule);
    return () => {
      disposed = true; if (frame) cancelAnimationFrame(frame); observer.disconnect();
      removeEventListener('scroll', schedule); removeEventListener('resize', resize); removeEventListener('resize', schedule);
      removeEventListener('pointermove', onPointer); reducedMotion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section className={styles.pourScroll} ref={sectionRef} aria-label="Scroll-driven epoxy floor pour demonstration">
      <div className={styles.pourStage} ref={stageRef}>
        <div className={styles.pourWorld}>
          <div className={styles.pourShadow} />
          <div className={styles.pourBoard} ref={boardRef}>
            {Array.from({ length: 3 }, (_, i) => <i key={i} className={styles.pourSlab} style={{ transform: `translateZ(${-((i + 1) * 1.2)}px)` }} />)}
            <div className={styles.pourFace}>
              <canvas ref={matteRef} className={styles.pourMatte} width="900" height="900" />
              <div className={styles.pourDust} />
              <canvas ref={wetRef} className={styles.pourWet} width="640" height="640" />
              <div className={styles.pourSheen} />
              <div className={styles.pourEdge} />
              <div className={styles.pourRipples}><i /><i /><i /></div>
              <span className={styles.pourHit} />
            </div>
          </div>
        </div>
        <span className={styles.pourPivot} ref={pivotRef} />
        <canvas className={styles.pourFlow} ref={flowRef} aria-hidden="true" />
        <img className={styles.pourDrum} ref={drumRef} src="/images/granolite-drum.webp" alt="Granolite epoxy compound drum" draggable="false" />
        <div className={styles.pourCopy}>
          <span className={styles.pourEyebrow}>DETAILS IN EVERY LAYER</span>
          <h3>Details that<br /><em>define quality.</em></h3>
          <p>Surface preparation, safe handling, and finishing — every stage is taught with intention and care.</p>
        </div>
        <div className={styles.pourScrollCue}><span />SCROLL TO POUR</div>
        <div className={styles.pourIndex}>MATERIAL STUDY <i>·</i> GRANOLITE EPOXY</div>
      </div>
    </section>
  );
}
