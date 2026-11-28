import { gsap } from 'gsap';

/*
 * 6.2 The page-load intro is pure CSS (motion.css, html.intro) so it starts at first paint and
 * never waits for this bundle. The <head> script decides whether it plays (first visit per
 * session, not under reduced motion). The orbit loops are CSS too.
 *
 * 6.5 This module adds the desktop-only scroll and pointer parallax.
 */

const DESKTOP = '(pointer: fine) and (min-width: 961px)';

export function initHero(reduced: boolean): (() => void) | void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero || reduced) return;

  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    const art = hero.querySelector<HTMLElement>('[data-hero-art]');
    const scrollTop = hero.querySelector('[data-scroll-plate="top"]');
    const pTop = hero.querySelector('[data-pointer-plate="top"]');
    const pMid = hero.querySelector('[data-pointer-plate="middle"]');
    if (!art || !scrollTop || !pTop || !pMid) return;

    const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to(art, { y: -40, ease: 'none', scrollTrigger: st });
    gsap.to(scrollTop, { y: -16, ease: 'none', scrollTrigger: { ...st } });

    const opts = { duration: 0.6, ease: 'power3.out' };
    const tx = gsap.quickTo(pTop, 'x', opts);
    const ty = gsap.quickTo(pTop, 'y', opts);
    const mx = gsap.quickTo(pMid, 'x', opts);
    const my = gsap.quickTo(pMid, 'y', opts);

    const onMove = (e: PointerEvent) => {
      const r = art.getBoundingClientRect();
      const nx = gsap.utils.clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2));
      const ny = gsap.utils.clamp(-1, 1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2));
      tx(nx * 6);
      ty(ny * 6);
      mx(nx * 3);
      my(ny * 3);
    };
    const onLeave = () => {
      tx(0);
      ty(0);
      mx(0);
      my(0);
    };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  });
  return () => mm.revert();
}
