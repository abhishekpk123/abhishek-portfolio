/**
 * One-shot "entered the viewport" detection on IntersectionObserver.
 * Used for every reveal that plays once: it needs no layout reads from script, so setting up
 * a hundred of them costs almost nothing (ScrollTrigger is kept only for scrubbed effects).
 *
 * `offset` mirrors ScrollTrigger's "top 85%": the element fires when its top passes 85% of
 * the viewport height. Elements that enter together arrive in one call, in document order,
 * so callers can stagger them.
 */
export function onceInView(
  targets: Element[],
  offset: number,
  onEnter: (entered: Element[]) => void,
): () => void {
  if (!targets.length) return () => {};
  // 0.85 -> "-15%" (shrinks the viewport's bottom edge), 1.25 -> "25%" (extends it).
  const bottom = Math.round((offset - 1) * 100);
  const io = new IntersectionObserver(
    (entries) => {
      const entered = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!entered.length) return;
      entered.forEach((el) => io.unobserve(el));
      entered.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      onEnter(entered);
    },
    // Extend upward so anything already above the viewport (after a jump) still counts.
    { rootMargin: `100000px 0px ${bottom}% 0px` },
  );
  targets.forEach((t) => io.observe(t));
  return () => io.disconnect();
}
