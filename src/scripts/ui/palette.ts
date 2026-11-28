import { gsap } from 'gsap';
import { navigate } from 'astro:transitions/client';
import { announce, copyText } from './copy';
import { scrollToHash } from '../core/scroll';

/**
 * 6.11 Command palette on a native modal <dialog> (focus is trapped by the browser).
 * Cmd+K / Ctrl+K or the header search button opens it; Escape or a click outside closes it.
 * The input is a combobox driving a listbox; a highlight slides between options.
 */
export function initPalette(reduced: boolean, signal: AbortSignal): () => void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-palette]');
  if (!dialog || typeof dialog.showModal !== 'function') return () => {};

  const panel = dialog.querySelector<HTMLElement>('[data-palette-panel]');
  const input = dialog.querySelector<HTMLInputElement>('[data-palette-input]');
  const hl = dialog.querySelector<HTMLElement>('[data-palette-hl]');
  const empty = dialog.querySelector<HTMLElement>('[data-palette-empty]');
  const items = [...dialog.querySelectorAll<HTMLElement>('[role="option"]')];
  if (!panel || !input || !hl) return () => {};

  const root = document.documentElement;
  let visible = items;
  let index = 0;
  let opener: HTMLElement | null = null;
  let isOpen = false;

  const highlight = (animate = true) => {
    items.forEach((it) => it.setAttribute('aria-selected', 'false'));
    const item = visible[index];
    if (!item) {
      input.removeAttribute('aria-activedescendant');
      gsap.set(hl, { opacity: 0 });
      return;
    }
    item.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', item.id);
    // offsetTop is relative to the list; the list sits 8px into the scroll area.
    gsap.to(hl, {
      y: item.offsetTop + 8,
      height: item.offsetHeight,
      opacity: 1,
      duration: animate && !reduced ? 0.22 : 0,
      ease: 'site-out',
      overwrite: 'auto',
    });
    item.scrollIntoView({ block: 'nearest' });
  };

  const filter = () => {
    const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    items.forEach((it) => {
      const hay = it.dataset.search ?? '';
      it.hidden = !terms.every((t) => hay.includes(t));
    });
    visible = items.filter((it) => !it.hidden);
    if (empty) empty.hidden = visible.length > 0;
    index = 0;
    highlight(false);
  };

  const afterClose = () => {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove('palette-open');
    document.dispatchEvent(new CustomEvent('palette:toggle', { detail: { open: false } }));
  };

  const close = (restore = true) => {
    if (dialog.open) dialog.close();
    afterClose();
    if (restore) opener?.focus();
  };

  const open = () => {
    if (dialog.open) return;
    opener = document.activeElement as HTMLElement | null;
    input.value = '';
    dialog.showModal();
    isOpen = true;
    root.classList.add('palette-open');
    document.dispatchEvent(new CustomEvent('palette:toggle', { detail: { open: true } }));
    filter();
    input.focus();
    if (!reduced) gsap.fromTo(panel, { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.2, ease: 'site-out' });
  };

  const run = async (item: HTMLElement | undefined) => {
    if (!item) return;
    const { action, value = '' } = item.dataset;
    if (action === 'jump') {
      close(false);
      // On pages without the section, go to it on the home page (client-side, with the transition).
      if (!scrollToHash(value)) void navigate(`/${value === '#top' ? '' : value}`);
    } else if (action === 'open') {
      close();
      window.open(value, '_blank', 'noopener');
    } else if (action === 'copy') {
      const ok = await copyText(value);
      close();
      announce(ok ? 'Email copied' : 'Could not copy the email address.');
    }
  };

  input.addEventListener('input', filter, { signal });
  input.addEventListener(
    'keydown',
    (e) => {
      const n = visible.length;
      if (!n && e.key !== 'Escape') return;
      if (e.key === 'ArrowDown') index = (index + 1) % n;
      else if (e.key === 'ArrowUp') index = (index - 1 + n) % n;
      else if (e.key === 'Home') index = 0;
      else if (e.key === 'End') index = n - 1;
      else if (e.key === 'Enter') {
        e.preventDefault();
        void run(visible[index]);
        return;
      } else return;
      e.preventDefault();
      highlight();
    },
    { signal },
  );

  items.forEach((it) => {
    it.addEventListener(
      'pointermove',
      () => {
        const i = visible.indexOf(it);
        if (i !== index && i >= 0) {
          index = i;
          highlight();
        }
      },
      { signal },
    );
    it.addEventListener('click', () => void run(it), { signal });
  });

  // Clicks on the dialog itself (outside the panel) close it.
  dialog.addEventListener('click', (e) => e.target === dialog && close(), { signal });
  // Escape (native cancel) and any other close path.
  dialog.addEventListener('close', () => {
    const wasOpen = isOpen;
    afterClose();
    if (wasOpen) opener?.focus();
  }, { signal });

  document.addEventListener(
    'keydown',
    (e) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.open) close();
        else open();
      }
    },
    { signal },
  );
  document.querySelectorAll('[data-palette-open]').forEach((btn) => btn.addEventListener('click', open, { signal }));

  return () => close(false);
}
