import { gsap } from 'gsap';
import type { Step } from '../../data/steps';

/**
 * 6.9 Method stepper. Steps are toggle buttons in an <ol>; Up/Down/Home/End move focus,
 * Enter/Space select (native button behavior). The detail pane is aria-live="polite".
 */
export function initMethod(reduced: boolean, signal: AbortSignal): () => void {
  const root = document.querySelector<HTMLElement>('[data-method]');
  const dataEl = root?.querySelector('[data-method-data]');
  if (!root || !dataEl) return () => {};

  const steps = JSON.parse(dataEl.textContent ?? '[]') as Step[];
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const num = root.querySelector<HTMLElement>('[data-method-num]');
  const title = root.querySelector<HTMLElement>('[data-method-title]');
  const body = root.querySelector<HTMLElement>('[data-method-body]');
  const chips = root.querySelector<HTMLElement>('[data-method-chips]');
  const bar = root.querySelector<HTMLElement>('[data-method-bar]');
  const list = root.querySelector<HTMLElement>('[data-method-list]');
  if (!num || !title || !body || !chips || !steps.length) return () => {};

  let current = Math.max(0, buttons.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));
  let tl: gsap.core.Timeline | null = null;

  const placeBar = (animate: boolean) => {
    const li = buttons[current]?.parentElement;
    if (!bar || !li) return;
    gsap.to(bar, {
      y: li.offsetTop,
      height: li.offsetHeight,
      opacity: 1,
      duration: animate && !reduced ? 0.45 : 0,
      ease: 'site-out',
      overwrite: 'auto',
    });
  };

  const renderChips = (items: string[]) => {
    chips.replaceChildren(
      ...items.map((c) => {
        const li = document.createElement('li');
        li.className = 'tag';
        li.textContent = c;
        return li;
      }),
    );
  };

  const fill = (s: Step) => {
    num.textContent = s.num;
    title.textContent = s.title;
    body.textContent = s.body;
    renderChips(s.chips);
  };

  const select = (i: number) => {
    if (i === current) return;
    current = i;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    placeBar(true);
    const s = steps[i];
    tl?.kill();
    if (reduced) {
      fill(s);
      return;
    }
    tl = gsap
      .timeline({ defaults: { ease: 'site-out' } })
      .to(num, { yPercent: -30, opacity: 0, duration: 0.35 }, 0)
      .to([title, body], { opacity: 0, duration: 0.2 }, 0)
      .add(() => fill(s))
      .fromTo(num, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45 })
      .fromTo([title, body], { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.05 }, '<')
      .add(() => {
        gsap.fromTo(chips.children, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: 'site-out' });
      }, '<0.1');
  };

  buttons.forEach((btn, i) => {
    btn.addEventListener('click', () => select(i), { signal });
    btn.addEventListener(
      'keydown',
      (e) => {
        const last = buttons.length - 1;
        const next =
          e.key === 'ArrowDown' ? (i === last ? 0 : i + 1)
          : e.key === 'ArrowUp' ? (i === 0 ? last : i - 1)
          : e.key === 'Home' ? 0
          : e.key === 'End' ? last
          : -1;
        if (next < 0) return;
        e.preventDefault();
        buttons[next].focus();
      },
      { signal },
    );
  });

  placeBar(false);
  const ro = new ResizeObserver(() => placeBar(false));
  if (list) ro.observe(list);
  // Webfont swap changes row heights.
  void document.fonts.ready.then(() => !signal.aborted && placeBar(false));

  return () => {
    ro.disconnect();
    tl?.kill();
    gsap.set([num, title, body, bar].filter(Boolean), { clearProps: 'all' });
  };
}
