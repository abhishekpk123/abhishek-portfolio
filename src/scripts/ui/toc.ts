/** Case-study table of contents: marks the section currently being read (aria-current). */
export function initToc(): () => void {
  const toc = document.querySelector<HTMLElement>('[data-toc]');
  if (!toc || !('IntersectionObserver' in window)) return () => {};
  const links = [...toc.querySelectorAll<HTMLAnchorElement>('[data-toc-link]')];
  const headings = links
    .map((l) => document.getElementById(l.dataset.tocLink ?? ''))
    .filter((h): h is HTMLElement => !!h);
  if (!headings.length) return () => {};

  const setActive = (id: string) =>
    links.forEach((l) => (l.dataset.tocLink === id ? l.setAttribute('aria-current', 'location') : l.removeAttribute('aria-current')));

  // The active section is the last heading that has scrolled above 30% of the viewport.
  const passed = new Set<string>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.boundingClientRect.top < window.innerHeight * 0.3) passed.add(e.target.id);
        else passed.delete(e.target.id);
      });
      const current = [...headings].reverse().find((h) => passed.has(h.id)) ?? headings[0];
      setActive(current.id);
    },
    { rootMargin: '0px 0px -70% 0px', threshold: [0, 1] },
  );
  headings.forEach((h) => io.observe(h));
  setActive(headings[0].id);
  return () => {
    io.disconnect();
    links.forEach((l) => l.removeAttribute('aria-current'));
  };
}
