import { gsap } from 'gsap';
import type { SplitText as SplitTextType } from 'gsap/SplitText';
import { onceInView } from '../core/inview';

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

const all = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel)];

/**
 * 6.3 Scroll reveals and 6.10 Path timeline (row cascade).
 * One-shot reveals use IntersectionObserver; text is split lazily, when it comes into view.
 * Returns a cleanup for observers and DOM changes the GSAP context cannot revert.
 */
export function initReveals(reduced: boolean): () => void {
  if (reduced) return () => {};
  let alive = true;
  const cleanups: (() => void)[] = [];
  const watch = (targets: Element[], offset: number, fn: (els: Element[]) => void) =>
    cleanups.push(onceInView(targets, offset, (els) => alive && fn(els)));
  /** Runs fn with SplitText once it has loaded (instantly after the first time). */
  const withSplit = (fn: (ST: typeof SplitTextType) => void) => void loadSplitText().then((ST) => alive && fn(ST));

  // Fetch SplitText shortly before the first split text gets close, never during page load.
  const firstSplit = document.querySelector('[data-reveal="lines"], [data-reveal="type"], [data-row-title]');
  if (firstSplit) watch([firstSplit], 1.25, () => void loadSplitText());

  // Headings: masked line reveal. autoSplit re-splits on resize (debounced) and keeps progress.
  watch(all('[data-reveal="lines"]'), 0.85, (els) =>
    withSplit((SplitText) =>
      els.forEach((el) => {
        gsap.set(el, { opacity: 1 });
        const split = SplitText.create(el, {
          ...LINES_OPTS,
          autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 0.9, stagger: 0.08, ease: 'site-out' }),
        });
        cleanups.push(() => split.revert());
      }),
    ),
  );

  // Mono labels: quick type-on.
  watch(all('[data-reveal="type"]'), 0.9, (els) =>
    els.forEach((el) => {
      const { chars, revert } = splitChars(el as HTMLElement);
      cleanups.push(revert);
      gsap.set(el, { opacity: 1 });
      gsap.from(chars, { opacity: 0, duration: 0.25, stagger: 0.012, ease: 'none' });
    }),
  );

  // Fade-up. Whatever enters together cascades (so grouped children stagger by 0.06s).
  const ups = all('[data-reveal="up"]');
  gsap.set(ups, { y: 24 });
  watch(ups, 0.88, (els) =>
    gsap.to(els, { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: 'site-out', overwrite: true, clearProps: 'transform' }),
  );

  // Rules: metric top lines draw from the left.
  watch(all('[data-reveal="rule"]'), 0.92, (els) =>
    gsap.fromTo(els, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'site-out', stagger: 0.06 }),
  );

  // Section borders draw when the bottom of the section reaches the viewport: observe a 1px marker.
  all('.section').forEach((sec) => {
    const marker = document.createElement('span');
    marker.setAttribute('aria-hidden', 'true');
    marker.style.cssText = 'position:absolute;left:0;bottom:0;width:1px;height:1px;pointer-events:none';
    sec.append(marker);
    cleanups.push(() => marker.remove());
    watch([marker], 0.96, () => gsap.fromTo(sec, { '--rule': 0 }, { '--rule': 1, duration: 1, ease: 'site-out' }));
  });

  // 6.10 Path rows cascade: meta, title (line reveal), details, tags.
  watch(all('[data-timeline-row]'), 0.82, (rows) =>
    withSplit((SplitText) =>
      rows.forEach((row, i) => {
        const tl = gsap.timeline({ defaults: { ease: 'site-out' }, delay: i * 0.12 });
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
      }),
    ),
  );

  return () => {
    alive = false;
    cleanups.forEach((fn) => fn());
  };
}
