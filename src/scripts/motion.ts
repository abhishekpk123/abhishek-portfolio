/**
 * Motion boot. One lifecycle: initMotion() / destroyMotion().
 * Interaction modules (header, palette, method, copy) always run; animation only when motion
 * is allowed. Everything is visible without JS, and a 2s safety timeout in <head> drops the
 * hidden pre-reveal states if this module never boots.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import Lenis from 'lenis';

import { initCards } from './cards';
import { initCopy } from './copy';
import { initCounters } from './counters';
import { initHeader } from './header';
import { initHero } from './hero';
import { initMagnetic } from './magnetic';
import { initMethod } from './method';
import { initPalette } from './palette';
import { initReveals } from './reveals';
import { scrollToHash, setLenis } from './scroll';

declare global {
  interface Window {
    __motionBooted?: boolean;
  }
}

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
CustomEase.create('site-out', '.23,1,.32,1');
CustomEase.create('site-inout', '.77,0,.175,1');

const root = document.documentElement;
const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

let ctx: gsap.Context | null = null;
let controller: AbortController | null = null;
let lenis: Lenis | null = null;
let cleanups: (() => void)[] = [];
const tick = (time: number) => lenis?.raf(time * 1000);

/** Runs one module; a failure in one never takes the rest of the page down. */
function safely<T>(name: string, fn: () => T): T | undefined {
  try {
    return fn();
  } catch (err) {
    console.error(`[motion] ${name} failed`, err);
    root.classList.add('motion-off');
    return undefined;
  }
}

function initSmoothScroll(signal: AbortSignal): void {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  setLenis(lenis);

  // Pause while the palette or mobile menu is open.
  const onToggle = (e: Event) => ((e as CustomEvent<{ open: boolean }>).detail.open ? lenis?.stop() : lenis?.start());
  document.addEventListener('menu:toggle', onToggle, { signal });
  document.addEventListener('palette:toggle', onToggle, { signal });
}

function initAnchors(signal: AbortSignal): void {
  document.addEventListener(
    'click',
    (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
      if (!a || a.target === '_blank') return;
      const href = a.getAttribute('href') ?? '';
      let hash: string | null = null;
      if (href.startsWith('#') && href.length > 1) hash = href;
      else if (href.startsWith('/#') && location.pathname === '/') hash = href.slice(1);
      if (hash && scrollToHash(hash)) e.preventDefault();
    },
    { signal },
  );
}

export function initMotion(): void {
  destroyMotion();
  const reduced = root.classList.contains('reduced');
  // If the safety net already fired (slow load), content is visible: do not animate it in again.
  const still = reduced || root.classList.contains('motion-off');
  controller = new AbortController();
  const { signal } = controller;

  if (!reduced) safely('lenis', () => initSmoothScroll(signal));
  initAnchors(signal);

  const add = (fn?: (() => void) | void) => fn && cleanups.push(fn);

  // Interaction: always on.
  add(safely('header', () => initHeader(reduced, signal)));
  add(safely('palette', () => initPalette(reduced, signal)));
  add(safely('copy', () => initCopy(signal)));

  // Animation: tracked by one context so destroy reverts every tween, trigger and split.
  ctx = gsap.context(() => {
    add(safely('method', () => initMethod(reduced, signal)));
    add(safely('hero', () => initHero(still)));
    add(safely('reveals', () => initReveals(still)));
    add(safely('cards', () => initCards(still, signal)));
    add(safely('counters', () => initCounters(still)));
    add(safely('magnetic', () => initMagnetic(reduced, signal)));
  });

  // Layout settles once webfonts land.
  void document.fonts.ready.then(() => !signal.aborted && ScrollTrigger.refresh());
}

export function destroyMotion(): void {
  controller?.abort();
  controller = null;
  cleanups.reverse().forEach((fn) => safely('cleanup', fn));
  cleanups = [];
  ctx?.revert();
  ctx = null;
  if (lenis) {
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenis = null;
    setLenis(null);
  }
}

let started = false;
export function start(): void {
  window.__motionBooted = true;
  if (started) return;
  started = true;

  // With <ClientRouter />, astro:page-load also fires for the first page, so init happens there.
  const hasRouter = !!document.querySelector('meta[name="astro-view-transitions-enabled"]');
  if (!hasRouter) safely('init', initMotion);

  // Follow OS setting changes live.
  reducedQuery.addEventListener('change', (e) => {
    root.classList.toggle('reduced', e.matches);
    if (e.matches) root.classList.add('intro-skip');
    safely('init', initMotion);
  });

  // Client-side navigation (Phase 6): tear down before the swap, rebuild after.
  document.addEventListener('astro:before-swap', destroyMotion);
  document.addEventListener('astro:page-load', () => safely('init', initMotion));
}
