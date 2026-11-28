/**
 * Scroll-driven motion, loaded as a separate chunk after the interaction layer is up, so the
 * browser evaluates it in its own task instead of one long boot task.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { initCards } from './cards';
import { initCounters } from './counters';
import { initHero } from './hero';
import { initMagnetic } from './magnetic';
import { initReveals } from './reveals';
import { setLenis } from '../core/scroll';

gsap.registerPlugin(ScrollTrigger);
// The page has no images that change layout after load; we refresh after webfonts instead.
ScrollTrigger.config({ autoRefreshEvents: 'visibilitychange,DOMContentLoaded,resize' });

type Cleanup = (() => void) | void;
interface Options {
  reduced: boolean;
  /** Reduced motion, or the safety net already showed everything: do not animate in. */
  still: boolean;
  signal: AbortSignal;
  context: gsap.Context;
  add: (fn: Cleanup) => void;
  safely: <T>(name: string, fn: () => T) => T | undefined;
}

let lenis: Lenis | null = null;
const tick = (time: number) => lenis?.raf(time * 1000);

function initSmoothScroll(signal: AbortSignal): () => void {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  setLenis(lenis);

  // Pause while the palette or mobile menu is open (they may already be open).
  const onToggle = (e: Event) => ((e as CustomEvent<{ open: boolean }>).detail.open ? lenis?.stop() : lenis?.start());
  document.addEventListener('menu:toggle', onToggle, { signal });
  document.addEventListener('palette:toggle', onToggle, { signal });
  const root = document.documentElement;
  if (root.classList.contains('menu-open') || root.classList.contains('palette-open')) lenis.stop();

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
    setLenis(null);
  };
}

/** 6.10 The Path timeline's vertical line draws with scroll (scrubbed, so it stays on ScrollTrigger). */
function initTimelineSpine(still: boolean): void {
  const timeline = document.querySelector('[data-timeline]');
  const spine = timeline?.querySelector('[data-timeline-line]');
  if (still || !timeline || !spine) return;
  gsap.fromTo(spine, { scaleY: 0, opacity: 1 }, {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: { trigger: timeline, start: 'top 75%', end: 'bottom 60%', scrub: 0.5 },
  });
}

function yieldToMain(): Promise<void> {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (s?.yield) return s.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export async function initScrollMotion({ reduced, still, signal, context, add, safely }: Options): Promise<void> {
  if (!reduced) add(safely('lenis', () => initSmoothScroll(signal)));

  const steps: [string, () => Cleanup][] = [
    ['reveals', () => initReveals(still)],
    ['timeline', () => initTimelineSpine(still)],
    ['cards', () => initCards(still, signal)],
    ['counters', () => initCounters(still)],
    ['hero', () => initHero(still)],
    ['magnetic', () => initMagnetic(reduced, signal)],
  ];
  for (const [name, fn] of steps) {
    await yieldToMain();
    if (signal.aborted) return;
    context.add(() => add(safely(name, fn)));
  }

  await document.fonts.ready;
  if (!signal.aborted) ScrollTrigger.refresh();
}
