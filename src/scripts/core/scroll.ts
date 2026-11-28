import type Lenis from 'lenis';

/** Shared smooth-scroll state so any module can scroll to a section. */
let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null): void => {
  lenis = instance;
};
export const getLenis = (): Lenis | null => lenis;

export const easeOutExpo = (t: number): number => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function headerHeight(): number {
  const header = document.querySelector<HTMLElement>('[data-header]');
  return header ? header.offsetHeight : 0;
}

/** The element that should receive focus after jumping to `target`. */
function focusTargetFor(target: HTMLElement): HTMLElement {
  const el = target.matches('h1, h2, h3, [tabindex]') ? target : (target.querySelector<HTMLElement>('h2, h1') ?? target);
  // Headings are not focusable by default; -1 lets script focus them without adding a tab stop.
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  return el;
}

/**
 * Scrolls to `#id` (or the top for `#top`), updates the URL without a history entry
 * and moves focus for keyboard and screen reader users.
 * Returns false if the target does not exist on this page.
 */
export function scrollToHash(hash: string): boolean {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  const toTop = id === '' || id === 'top';
  const target = toTop ? document.getElementById('top') : document.getElementById(id);
  if (!target) return false;

  if (lenis) {
    // A link in the mobile menu fires while Lenis is paused for the open menu. Resume it first:
    // Lenis.start() resets any running scroll, so resuming later (on menu close) would cancel ours.
    if (lenis.isStopped) lenis.start();
    // If the page was just moved without Lenis (scrollbar, keyboard, focus scroll) and its scroll
    // event has not been processed yet, Lenis would animate from a stale position. Sync first.
    if (!lenis.isScrolling) lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    // Lenis already honours scroll-padding-top on <html>; replace it with the live header height.
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    lenis.scrollTo(toTop ? 0 : target, {
      offset: toTop ? 0 : padding - headerHeight(),
      duration: 1.2,
      easing: easeOutExpo,
    });
  } else if (toTop) {
    window.scrollTo({ top: 0 });
  } else {
    // scroll-padding-top on <html> keeps the section clear of the sticky header.
    target.scrollIntoView({ block: 'start' });
  }

  const url = toTop ? location.pathname + location.search : `#${id}`;
  history.replaceState(history.state, '', url);
  focusTargetFor(target).focus({ preventScroll: true });
  return true;
}
