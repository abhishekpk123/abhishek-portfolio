import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkEntry = CollectionEntry<'work'>;

/** Published case studies, in display order. Drafts are included only in `astro dev`. */
export async function getWork(includeDrafts = import.meta.env.DEV): Promise<WorkEntry[]> {
  const entries = await getCollection('work', ({ data }) => includeDrafts || !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** slug -> /work/slug for case studies that are live in this build (never drafts). */
export async function publishedLinks(): Promise<Record<string, string>> {
  const live = await getWork(false);
  return Object.fromEntries(live.map((e) => [e.data.slug, `/work/${e.data.slug}/`]));
}

/**
 * Wraps [bracketed placeholder] text in rendered case-study HTML in <span class="placeholder">,
 * so unfinished copy such as "[TODO] ..." stays visibly marked. Tags and code are left alone.
 */
export function markPlaceholders(html: string): string {
  let inCode = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        if (/^<(code|pre)[\s>]/i.test(part)) inCode++;
        else if (/^<\/(code|pre)>/i.test(part)) inCode = Math.max(0, inCode - 1);
        return part;
      }
      return inCode ? part : part.replace(/\[[^\]<\n]+\]/g, (m) => `<span class="placeholder">${m}</span>`);
    })
    .join('');
}

/** Shared-element names: the card and the case-study hero use the same ones (6.13). */
export const vtName = {
  media: (slug: string) => `work-${slug}-media`,
  title: (slug: string) => `work-${slug}-title`,
};
