import { gsap } from 'gsap';
import { onceInView } from '../core/inview';

/**
 * 6.7 Project cards.
 * Scroll-in rise + thumbnail wipe, pointer-reactive art (via --px/--py on the thumbnail,
 * consumed by ProjectArt CSS) and a decorative "View" follower over thumbnails.
 * Hover lift, zoom, shadow and chip underlines are pure CSS.
 */
export function initCards(reduced: boolean, signal: AbortSignal): () => void {
  const cards = [...document.querySelectorAll<HTMLElement>('[data-card]')];
  if (!cards.length || reduced) return () => {};

  // After a client-side navigation, published cards were just morph targets: leave them shown.
  const swapped = document.documentElement.classList.contains('swapped');
  const toReveal = swapped ? cards.filter((c) => !c.hasAttribute('data-shared')) : cards;
  gsap.set(toReveal, { y: 40 });
  const stopReveal = onceInView(toReveal, 0.88, (batch) => {
    gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'site-out', clearProps: 'transform' });
    batch.forEach((card, i) => {
      const thumb = card.querySelector('[data-card-thumb]');
      if (!thumb) return;
      gsap.fromTo(
        thumb,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, delay: i * 0.1, ease: 'site-inout' },
      );
    });
  });

  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return stopReveal;

  const cursor = document.createElement('div');
  cursor.className = 'view-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.textContent = 'View';
  document.body.append(cursor);
  gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0 });
  const cx = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
  const cy = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });
  let shown = false;

  const show = (x: number, y: number) => {
    if (shown) {
      cx(x);
      cy(y);
      return;
    }
    shown = true;
    gsap.set(cursor, { x, y });
    cx(x);
    cy(y);
    gsap.to(cursor, { scale: 1, duration: 0.2, ease: 'site-out', overwrite: 'auto' });
  };
  const hide = () => {
    if (!shown) return;
    shown = false;
    gsap.to(cursor, { scale: 0, duration: 0.2, ease: 'site-out', overwrite: 'auto' });
  };

  cards.forEach((card) => {
    const thumb = card.querySelector<HTMLElement>('[data-card-thumb]');
    // The "View" follower and pointer art only make sense on cards that are links.
    if (!thumb || !card.querySelector('.stretch')) return;
    const reset = () => {
      thumb.style.setProperty('--px', '0');
      thumb.style.setProperty('--py', '0');
    };
    card.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = thumb.getBoundingClientRect();
        const over =
          e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom &&
          !(e.target as Element).closest('.visit');
        if (!over) {
          hide();
          reset();
          return;
        }
        thumb.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        thumb.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        show(e.clientX, e.clientY);
      },
      { signal, passive: true },
    );
    card.addEventListener(
      'pointerleave',
      () => {
        hide();
        reset();
      },
      { signal },
    );
  });
  window.addEventListener('scroll', hide, { signal, passive: true });

  return () => {
    stopReveal();
    cursor.remove();
    cards.forEach((c) => c.querySelector<HTMLElement>('[data-card-thumb]')?.style.removeProperty('--px'));
  };
}
