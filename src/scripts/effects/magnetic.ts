import { gsap } from 'gsap';

const PAD = 24; // reach beyond the button's bounds
const PULL = 8; // max button travel
const EXTRA = 4; // label travels this much further

/** 6.6 Magnetic primary buttons. Fine pointers only, off under reduced motion. */
export function initMagnetic(reduced: boolean, signal: AbortSignal): () => void {
  const els = [...document.querySelectorAll<HTMLElement>('[data-magnetic]')];
  if (reduced || !els.length || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};

  const active = new WeakSet<HTMLElement>();
  let frame = 0;
  let px = 0;
  let py = 0;

  const update = () => {
    frame = 0;
    for (const el of els) {
      const label = el.querySelector<HTMLElement>('.btn-label');
      // Measure the untransformed box so the pull does not feed back into itself.
      const r = el.getBoundingClientRect();
      const left = r.left - Number(gsap.getProperty(el, 'x'));
      const top = r.top - Number(gsap.getProperty(el, 'y'));
      const inside =
        px >= left - PAD && px <= left + r.width + PAD && py >= top - PAD && py <= top + r.height + PAD;

      if (inside) {
        const nx = gsap.utils.clamp(-1, 1, (px - (left + r.width / 2)) / (r.width / 2 + PAD));
        const ny = gsap.utils.clamp(-1, 1, (py - (top + r.height / 2)) / (r.height / 2 + PAD));
        gsap.to(el, { x: nx * PULL, y: ny * PULL, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
        if (label) gsap.to(label, { x: nx * EXTRA, y: ny * EXTRA, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
        active.add(el);
      } else if (active.has(el)) {
        active.delete(el);
        gsap.to(label ? [el, label] : el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });
      }
    }
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    },
    { signal, passive: true },
  );

  return () => {
    cancelAnimationFrame(frame);
    els.forEach((el) => gsap.set([el, el.querySelector('.btn-label')].filter(Boolean), { clearProps: 'transform' }));
  };
}
