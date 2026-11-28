import { gsap } from 'gsap';

/**
 * 6.8 Header: hide on scroll down, show on scroll up, scrolled state, active-section dot,
 * and the mobile menu sheet (focus trap, Escape, scroll lock, staggered links).
 */

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function initHeader(reduced: boolean, signal: AbortSignal): () => void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return () => {};
  const cleanups: (() => void)[] = [];
  const root = document.documentElement;

  // Shortcut label: Ctrl K everywhere except Apple devices. The inline script in Header.astro
  // does this before first paint; this repeats it for pages swapped in by client-side navigation.
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  if (!/mac|iphone|ipad|ipod/i.test(nav.userAgentData?.platform || navigator.platform || '')) {
    header.querySelectorAll('[data-kbd]').forEach((el) => (el.textContent = 'Ctrl K'));
    header.querySelectorAll('[data-palette-open]').forEach((el) => el.setAttribute('aria-label', 'Search, shortcut Control K'));
  }

  /* ---------- mobile menu ---------- */
  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const sheet = document.querySelector<HTMLElement>('[data-menu]');
  const label = header.querySelector<HTMLElement>('[data-menu-label]');
  const isOpen = () => toggle?.getAttribute('aria-expanded') === 'true';

  if (toggle && sheet) {
    let lastFocus: HTMLElement | null = null;
    const items = [...sheet.querySelectorAll<HTMLElement>('[data-menu-item]')];

    const setOpen = (open: boolean) => {
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close menu' : 'Open menu';
      root.classList.toggle('menu-open', open);
      document.dispatchEvent(new CustomEvent('menu:toggle', { detail: { open } }));
    };

    const open = () => {
      lastFocus = document.activeElement as HTMLElement | null;
      gsap.killTweensOf([sheet, ...items]);
      sheet.hidden = false;
      setOpen(true);
      header.classList.remove('is-hidden');
      if (!reduced) {
        gsap.fromTo(sheet, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'site-out' });
        gsap.fromTo(items, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, delay: 0.05, ease: 'site-out' });
      }
      sheet.querySelector<HTMLElement>('[data-menu-link]')?.focus();
    };

    const close = (restore = true) => {
      if (!isOpen()) return;
      setOpen(false);
      const finish = () => {
        sheet.hidden = true;
        gsap.set([sheet, ...items], { clearProps: 'opacity,transform' });
      };
      if (reduced) finish();
      else gsap.to(sheet, { opacity: 0, duration: 0.2, ease: 'site-out', onComplete: finish });
      if (restore) (lastFocus ?? toggle).focus();
    };

    toggle.addEventListener('click', () => (isOpen() ? close() : open()), { signal });
    // A link inside the sheet closes it; the anchor handler does the scrolling.
    sheet.addEventListener('click', (e) => (e.target as Element).closest('a') && close(false), { signal });
    document.addEventListener(
      'keydown',
      (e) => {
        if (!isOpen()) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          close();
        } else if (e.key === 'Tab') {
          const focusables = [toggle, ...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)];
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement as HTMLElement | null;
          if (!active || !focusables.includes(active)) {
            e.preventDefault();
            first.focus();
          } else if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus();
          }
        }
      },
      { signal },
    );
    window.matchMedia('(min-width: 720px)').addEventListener('change', (e) => e.matches && close(false), { signal });
    cleanups.push(() => {
      sheet.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      root.classList.remove('menu-open');
    });
  }

  /* ---------- hide / show + scrolled state ---------- */
  let lastY = window.scrollY;
  let frame = 0;
  const onScroll = () => {
    frame = 0;
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    const keepShown = y <= 120 || isOpen() || header.contains(document.activeElement);
    if (keepShown || y < lastY - 2) header.classList.remove('is-hidden');
    else if (y > lastY + 2) header.classList.add('is-hidden');
    lastY = y;
  };
  onScroll();
  window.addEventListener('scroll', () => frame || (frame = requestAnimationFrame(onScroll)), { signal, passive: true });
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'), { signal });
  cleanups.push(() => {
    cancelAnimationFrame(frame);
    header.classList.remove('is-hidden', 'is-scrolled');
  });

  /* ---------- active section dot ---------- */
  const links = [...header.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const dot = header.querySelector<HTMLElement>('[data-nav-dot]');
  const sections = links
    .map((l) => document.getElementById(l.dataset.navLink ?? ''))
    .filter((s): s is HTMLElement => !!s);

  if (dot && sections.length && 'IntersectionObserver' in window) {
    const inBand = new Set<string>();
    let current: string | null = null;
    let placed = false;

    const place = () => {
      const id = sections.find((s) => inBand.has(s.id))?.id ?? null;
      if (id === current) return;
      current = id;
      links.forEach((l) => (l.dataset.navLink === id ? l.setAttribute('aria-current', 'location') : l.removeAttribute('aria-current')));
      const link = links.find((l) => l.dataset.navLink === id);
      if (!link) {
        gsap.to(dot, { opacity: 0, duration: reduced ? 0 : 0.2 });
        return;
      }
      const x = link.offsetLeft + link.offsetWidth / 2 - dot.offsetWidth / 2;
      // FLIP-style: the dot travels from its last position to the new link.
      gsap.to(dot, { x, opacity: 1, duration: reduced || !placed ? 0 : 0.45, ease: 'site-out', overwrite: 'auto' });
      placed = true;
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => (en.isIntersecting ? inBand.add(en.target.id) : inBand.delete(en.target.id)));
        place();
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    const onResize = () => {
      const link = links.find((l) => l.dataset.navLink === current);
      if (link) gsap.set(dot, { x: link.offsetLeft + link.offsetWidth / 2 - dot.offsetWidth / 2 });
    };
    window.addEventListener('resize', onResize, { signal });
    cleanups.push(() => {
      io.disconnect();
      links.forEach((l) => l.removeAttribute('aria-current'));
      gsap.set(dot, { clearProps: 'all' });
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
