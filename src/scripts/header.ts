/**
 * Header behavior. Phase 2: mobile menu (open/close, Escape, focus trap, scroll lock).
 * Phase 3 adds hide-on-scroll, scrolled state and the active-section dot.
 */

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

let controller: AbortController | null = null;

export function initHeader(): void {
  destroyHeader();
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const sheet = document.querySelector<HTMLElement>('[data-menu]');
  const label = document.querySelector<HTMLElement>('[data-menu-label]');
  if (!toggle || !sheet) return;

  controller = new AbortController();
  const { signal } = controller;
  let lastFocus: HTMLElement | null = null;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const open = () => {
    lastFocus = document.activeElement as HTMLElement | null;
    sheet.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (label) label.textContent = 'Close menu';
    document.documentElement.classList.add('menu-open');
    document.dispatchEvent(new CustomEvent('menu:toggle', { detail: { open: true } }));
    sheet.querySelector<HTMLElement>('[data-menu-link]')?.focus();
  };

  const close = (restore = true) => {
    if (!isOpen()) return;
    sheet.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (label) label.textContent = 'Open menu';
    document.documentElement.classList.remove('menu-open');
    document.dispatchEvent(new CustomEvent('menu:toggle', { detail: { open: false } }));
    if (restore) (lastFocus ?? toggle).focus();
  };

  toggle.addEventListener('click', () => (isOpen() ? close() : open()), { signal });

  // Following a link closes the sheet; the anchor scroll handles the rest.
  sheet.addEventListener(
    'click',
    (e) => {
      const a = (e.target as HTMLElement).closest('a');
      if (a) close(false);
    },
    { signal },
  );

  document.addEventListener(
    'keydown',
    (e) => {
      if (!isOpen()) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === 'Tab') {
        const items = [toggle, ...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)];
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        } else if (!items.includes(active as HTMLElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    { signal },
  );

  // Close if the viewport grows past the mobile breakpoint.
  const mq = window.matchMedia('(min-width: 720px)');
  mq.addEventListener('change', (e) => e.matches && close(false), { signal });
}

export function destroyHeader(): void {
  controller?.abort();
  controller = null;
  document.documentElement.classList.remove('menu-open');
}
