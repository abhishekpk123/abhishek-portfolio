/** 6.12 Copy email: clipboard with an execCommand fallback, icon morph, label roll, live announcement. */

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

let clearTimer = 0;
/** Speaks a short message through the page-wide polite live region. */
export function announce(message: string): void {
  const region = document.querySelector<HTMLElement>('[data-announcer]');
  if (!region) return;
  region.textContent = '';
  window.clearTimeout(clearTimer);
  requestAnimationFrame(() => {
    region.textContent = message;
    clearTimer = window.setTimeout(() => (region.textContent = ''), 3000);
  });
}

export function initCopy(signal: AbortSignal): () => void {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-copy]')];
  const timers = new Map<HTMLButtonElement, number>();

  buttons.forEach((btn) => {
    btn.addEventListener(
      'click',
      async () => {
        const ok = await copyText(btn.dataset.copy ?? '');
        announce(ok ? 'Email copied' : 'Could not copy. Select the email address instead.');
        if (!ok) return;
        btn.classList.add('is-copied');
        window.clearTimeout(timers.get(btn));
        timers.set(btn, window.setTimeout(() => btn.classList.remove('is-copied'), 1800));
      },
      { signal },
    );
  });

  return () => {
    timers.forEach((t) => window.clearTimeout(t));
    buttons.forEach((b) => b.classList.remove('is-copied'));
  };
}
