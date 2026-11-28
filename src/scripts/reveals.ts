import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

const LINES_OPTS = { type: 'lines', mask: 'lines', linesClass: 'line', aria: 'none' } as const;

/** Splits a mono label into per-character spans, keeping one readable copy for screen readers. */
function splitChars(el: HTMLElement): { chars: HTMLElement[]; revert: () => void } {
  const original = el.innerHTML;
  const text = el.textContent ?? '';
  const sr = document.createElement('span');
  sr.className = 'visually-hidden';
  sr.textContent = text;
  const visual = document.createElement('span');
  visual.className = 'type-chars';
  visual.setAttribute('aria-hidden', 'true');
  const chars = [...text].map((c) => {
    const s = document.createElement('span');
    s.textContent = c;
    visual.append(s);
    return s;
  });
  el.replaceChildren(sr, visual);
  return { chars, revert: () => (el.innerHTML = original) };
}

/** 6.3 Scroll reveals and 6.10 Path timeline. Returns a cleanup for DOM changes GSAP cannot revert. */
export function initReveals(reduced: boolean): () => void {
  const cleanups: (() => void)[] = [];
  if (reduced) return () => {};

  // Headings: masked line reveal. autoSplit re-splits on resize and keeps the animation progress.
  gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    gsap.set(el, { opacity: 1 });
    SplitText.create(el, {
      ...LINES_OPTS,
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.9,
          stagger: 0.08,
          ease: 'site-out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        }),
    });
  });

  // Mono labels: quick type-on.
  gsap.utils.toArray<HTMLElement>('[data-reveal="type"]').forEach((el) => {
    const { chars, revert } = splitChars(el);
    cleanups.push(revert);
    gsap.set(el, { opacity: 1 });
    gsap.from(chars, {
      opacity: 0,
      duration: 0.25,
      stagger: 0.012,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // Fade-up. Batching staggers whatever enters together, so grouped children cascade.
  const ups = gsap.utils.toArray<HTMLElement>('[data-reveal="up"]');
  gsap.set(ups, { y: 24 });
  ScrollTrigger.batch(ups, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'site-out',
        overwrite: true,
        clearProps: 'transform',
      }),
  });

  // Rules: metric top lines and section borders draw from the left.
  gsap.utils.toArray<HTMLElement>('[data-reveal="rule"]').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, {
      scaleX: 1,
      duration: 1,
      ease: 'site-out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });
  gsap.utils.toArray<HTMLElement>('.section').forEach((sec) => {
    gsap.fromTo(sec, { '--rule': 0 }, {
      '--rule': 1,
      duration: 1,
      ease: 'site-out',
      scrollTrigger: { trigger: sec, start: 'bottom 96%', once: true },
    });
  });

  // 6.10 Path timeline: spine draws with scroll; each row cascades meta, title, details, tags.
  const timeline = document.querySelector<HTMLElement>('[data-timeline]');
  if (timeline) {
    const spine = timeline.querySelector('[data-timeline-line]');
    if (spine) {
      gsap.fromTo(spine, { scaleY: 0, opacity: 1 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 75%', end: 'bottom 60%', scrub: 0.5 },
      });
    }
    timeline.querySelectorAll<HTMLElement>('[data-timeline-row]').forEach((row) => {
      const title = row.querySelector<HTMLElement>('[data-row-title]');
      const tl = gsap.timeline({
        defaults: { ease: 'site-out' },
        scrollTrigger: { trigger: row, start: 'top 82%', once: true },
      });
      tl.fromTo(row.querySelectorAll('[data-row-meta]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 });
      if (title) {
        const split = SplitText.create(title, LINES_OPTS);
        tl.set(title, { opacity: 1 }, 0.1);
        tl.from(split.lines, { yPercent: 105, duration: 0.8, stagger: 0.08 }, 0.1);
      }
      tl.fromTo(row.querySelectorAll('[data-row-fade]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06 }, 0.3);
      tl.fromTo(row.querySelectorAll('[data-row-tags] > li'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 }, 0.5);
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
