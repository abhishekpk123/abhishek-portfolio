import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

const INTRO_KEY = 'intro-played';
const DESKTOP = '(pointer: fine) and (min-width: 961px)';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function markIntroPlayed(): void {
  try {
    sessionStorage.setItem(INTRO_KEY, '1');
  } catch {
    /* storage blocked: intro simply plays again next load */
  }
  document.documentElement.classList.add('intro-skip');
}

/** 6.2 Page-load intro. Runs once per session, never under reduced motion. */
async function playIntro(hero: HTMLElement): Promise<void> {
  await Promise.race([document.fonts.ready, wait(1000)]);

  const header = document.querySelector<HTMLElement>('[data-header]');
  const q = <T extends Element = HTMLElement>(s: string) => [...hero.querySelectorAll<T>(s)];
  const title = hero.querySelector<HTMLElement>('[data-hero-title]');
  if (!title) return;

  const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'line', aria: 'none' });
  const touched: Element[] = [title, ...q('[data-hero-badge], [data-hero-identity], [data-hero-fade], [data-hero-caption]')];
  const svgParts = q<SVGElement>('[data-plate="middle"], [data-plate="top"], [data-tile], .wire-draw');
  if (header) touched.push(header);

  const tl = gsap.timeline({
    defaults: { ease: 'site-out' },
    onComplete: () => {
      split.revert();
      markIntroPlayed();
      gsap.set([...touched, ...svgParts], { clearProps: 'all' });
    },
  });

  if (header) {
    tl.set(header, { transition: 'none' }, 0);
    tl.fromTo(header, { yPercent: -100 }, { yPercent: 0, duration: 0.6 }, 0);
  }
  tl.fromTo('[data-hero-badge]', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 0);
  tl.fromTo('[data-hero-identity]', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 0.08);
  tl.set(title, { opacity: 1 }, 0.15);
  tl.from(split.lines, { yPercent: 110, duration: 0.9, stagger: 0.1 }, 0.15);
  tl.fromTo(q('[data-hero-fade]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.5);

  // Illustration assembles: wireframe draws, middle plate drops, top plate lands, tiles pop.
  tl.fromTo(q<SVGElement>('.wire-draw'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 0.1);
  tl.fromTo('[data-plate="middle"]', { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.5 }, 0.55);
  tl.fromTo('[data-plate="top"]', { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.4)' }, 0.75);
  tl.fromTo(
    q<SVGElement>('[data-tile]'),
    { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' },
    { opacity: 1, scale: 1, duration: 0.35, stagger: 0.06, ease: 'back.out(2)' },
    1.0,
  );
  tl.fromTo(q('[data-hero-caption]'), { opacity: 0 }, { opacity: 1, duration: 0.45 }, 1.1);
}

/** 6.5 Scroll and pointer parallax. Desktop only. Orbit loops are CSS. */
function ambient(hero: HTMLElement): () => void {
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

export function initHero(reduced: boolean): (() => void) | void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero || reduced) return;
  if (!document.documentElement.classList.contains('intro-skip')) void playIntro(hero);
  return ambient(hero);
}
