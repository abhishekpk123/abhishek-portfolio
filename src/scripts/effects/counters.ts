import { gsap } from 'gsap';

/**
 * 6.4 Counters. Numbers count up once when 60% visible. The screen reader text is a separate
 * visually hidden span holding the final value, so the count itself is never announced.
 */
export function initCounters(reduced: boolean): () => void {
  const els = [...document.querySelectorAll<HTMLElement>('[data-count]')];
  if (reduced || !els.length || !('IntersectionObserver' in window)) return () => {};

  const tweens: gsap.core.Tween[] = [];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const el = entry.target.querySelector<HTMLElement>('[data-count]');
        if (!el) return;
        const end = Number(el.dataset.count);
        const counter = { v: 0 };
        tweens.push(
          gsap.to(counter, {
            v: end,
            duration: 1.2,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = Math.round(counter.v).toLocaleString('en-IN');
            },
          }),
        );
      });
    },
    { threshold: 0.6 },
  );

  els.forEach((el) => {
    if (!Number(el.dataset.count)) return; // 0 has nothing to count
    el.textContent = '0';
    io.observe(el.closest('p') ?? el);
  });

  return () => {
    io.disconnect();
    tweens.forEach((t) => t.kill());
    els.forEach((el) => (el.textContent = Number(el.dataset.count ?? 0).toLocaleString('en-IN')));
  };
}
