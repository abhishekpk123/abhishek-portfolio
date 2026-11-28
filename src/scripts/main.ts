/**
 * Motion boot. One lifecycle: initMotion() / destroyMotion().
 *
 * Loading is staged so no single task blocks the main thread for long:
 *   1. this entry chunk: GSAP core + interaction (header, palette, copy, method stepper)
 *   2. scroll-motion chunk: Lenis, ScrollTrigger, reveals, cards, counters, parallax, magnetic
 *   3. SplitText, fetched in the background and used when a heading scrolls into view
 * The hero intro is pure CSS and does not wait for any of this.
 *
 * Everything is visible without JS, and a 2s safety timeout in <head> drops the hidden
 * pre-reveal states if this module never boots.
 */
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

import { initCopy } from './ui/copy';
import { initHeader } from './ui/header';
import { initMethod } from './ui/method';
import { initPalette } from './ui/palette';
import { scrollToHash } from './core/scroll';
import { initToc } from './ui/toc';

declare global {
  interface Window {
    __motionBooted?: boolean;
  }
}

gsap.registerPlugin(CustomEase);
CustomEase.create('site-out', '.23,1,.32,1');
CustomEase.create('site-inout', '.77,0,.175,1');

const root = document.documentElement;
const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

let ctx: gsap.Context | null = null;
let controller: AbortController | null = null;
let cleanups: (() => void)[] = [];
let scrollMotion: Promise<typeof import('./effects/scroll-motion')> | null = null;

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
    // Capture phase: runs before the ClientRouter's own click handler, which then sees the
    // event as handled and leaves in-page anchors to us (smooth scroll + focus).
    { signal, capture: true },
  );
}

export function initMotion(): void {
  destroyMotion();
  const reduced = root.classList.contains('reduced');
  // If the safety net already fired (slow load), content is visible: do not animate it in again.
  const still = reduced || root.classList.contains('motion-off');
  controller = new AbortController();
  const { signal } = controller;
  const add = (fn?: (() => void) | void) => {
    if (fn) cleanups.push(fn);
  };

  // Stage 1: interaction. Anchors and the header (mobile menu) first, the rest one task each.
  initAnchors(signal);
  add(safely('header', () => initHeader(reduced, signal)));
  const context = gsap.context(() => {});
  ctx = context;
  const interaction: [string, () => (() => void) | void][] = [
    ['palette', () => initPalette(reduced, signal)],
    ['copy', () => initCopy(signal)],
    ['method', () => initMethod(reduced, signal)],
    ['toc', () => initToc()],
  ];

  void (async () => {
    for (const [name, fn] of interaction) {
      await yieldToMain();
      if (signal.aborted) return;
      add(safely(name, fn));
    }
    // Stage 2: scroll motion, in its own chunk and tasks. Tracked by one context for destroy.
    try {
      scrollMotion ??= import('./effects/scroll-motion');
      const m = await scrollMotion;
      if (!signal.aborted) await m.initScrollMotion({ reduced, still, signal, context, add, safely });
    } catch (err) {
      console.error('[motion] scroll motion failed to load', err);
      root.classList.add('motion-off');
    }
  })();
}

/** Gives the browser a chance to paint and handle input between setup steps. */
function yieldToMain(): Promise<void> {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (s?.yield) return s.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export function destroyMotion(): void {
  controller?.abort();
  controller = null;
  cleanups.reverse().forEach((fn) => safely('cleanup', fn));
  cleanups = [];
  ctx?.revert();
  ctx = null;
}

let started = false;
export function start(): void {
  window.__motionBooted = true;
  if (started) return;
  started = true;

  // This module loads after first paint, so the first page's astro:page-load has already fired:
  // init now, then once per client-side navigation.
  safely('init', initMotion);

  // Follow OS setting changes live.
  reducedQuery.addEventListener('change', (e) => {
    root.classList.toggle('reduced', e.matches);
    if (e.matches) root.classList.add('intro-skip');
    safely('init', initMotion);
  });

  // 6.13 Client-side navigation: kill triggers, splits and Lenis before the swap, rebuild after.
  let swapped = false;
  document.addEventListener('astro:before-swap', () => safely('destroy', destroyMotion));
  document.addEventListener('astro:after-swap', () => (swapped = true));
  document.addEventListener('astro:page-load', () => {
    if (!swapped) return;
    swapped = false;
    safely('init', initMotion);
  });
}
