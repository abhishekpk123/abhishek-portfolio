import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { SplitText as SplitTextType } from 'gsap/SplitText';

const LINES_OPTS = { type: 'lines', mask: 'lines', linesClass: 'line', aria: 'none' } as const;

/** SplitText is only needed once a heading scrolls into view, so it loads as its own chunk. */
let splitTextModule: Promise<typeof SplitTextType> | null = null;
const loadSplitText = () =>
  (splitTextModule ??= import('gsap/SplitText').then(({ SplitText }) => {
    gsap.registerPlugin(SplitText);
    return SplitText;
  }));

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

/**
 * 6.3 Scroll reveals and 6.10 Path timeline.
 * Text is split lazily, when it scrolls into view, so boot does no line measuring at all.
 * Returns a cleanup for the DOM changes the GSAP context cannot revert.
 */
export function initReveals(reduced: boolean): () => void {
  if (reduced) return () => {};
  let alive = true;
  const cleanups: (() => void)[] = [];
  const onEnter = (trigger: Element, start: string, fn: () => void) =>
    ScrollTrigger.create({ trigger, start, once: true, onEnter: fn });
  /** Runs fn with SplitText once it has loaded (instantly after the first time). */
  const withSplit = (fn: (ST: typeof SplitTextType) => void) =>
    void loadSplitText().then((ST) => alive && fn(ST));

  // Warm the chunk while the browser is idle so the first heading does not wait on the network.
  const idle = (window as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
  if (idle) idle(() => void loadSplitText());
  else setTimeout(() => void loadSplitText(), 1500);

  // Headings: masked line reveal. autoSplit re-splits on resize (debounced) and keeps progress.
  gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    onEnter(el, 'top 85%', () => withSplit((SplitText) => {
      gsap.set(el, { opacity: 1 });
      const split = SplitText.create(el, {
        ...LINES_OPTS,
        autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 0.9, stagger: 0.08, ease: 'site-out' }),
      });
      cleanups.push(() => split.revert());
    }));
  });

  // Mono labels: quick type-on.
  gsap.utils.toArray<HTMLElement>('[data-reveal="type"]').forEach((el) => {
    onEnter(el, 'top 90%', () => {
      const { chars, revert } = splitChars(el);
      cleanups.push(revert);
      gsap.set(el, { opacity: 1 });
      gsap.from(chars, { opacity: 0, duration: 0.25, stagger: 0.012, ease: 'none' });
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
    onEnter(el, 'top 92%', () => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'site-out' }));
  });
  gsap.utils.toArray<HTMLElement>('.section').forEach((sec) => {
    onEnter(sec, 'bottom 96%', () => gsap.fromTo(sec, { '--rule': 0 }, { '--rule': 1, duration: 1, ease: 'site-out' }));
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
      onEnter(row, 'top 82%', () => withSplit((SplitText) => {
        const tl = gsap.timeline({ defaults: { ease: 'site-out' } });
        tl.fromTo(row.querySelectorAll('[data-row-meta]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 });
        const title = row.querySelector<HTMLElement>('[data-row-title]');
        if (title) {
          const split = SplitText.create(title, LINES_OPTS);
          cleanups.push(() => split.revert());
          tl.set(title, { opacity: 1 }, 0.1);
          tl.from(split.lines, { yPercent: 105, duration: 0.8, stagger: 0.08 }, 0.1);
        }
        tl.fromTo(row.querySelectorAll('[data-row-fade]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06 }, 0.3);
        tl.fromTo(row.querySelectorAll('[data-row-tags] > li'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 }, 0.5);
      }));
    });
  }

  return () => {
    alive = false;
    cleanups.forEach((fn) => fn());
  };
}
