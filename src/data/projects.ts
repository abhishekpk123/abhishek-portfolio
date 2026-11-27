import type { ImageMetadata } from 'astro';
import { links } from './site';

export type ProjectArtId = 'launcher' | 'dashboard' | 'browser';

export interface Project {
  slug: string;
  title: string;
  meta: string;
  year: string;
  summary: string;
  chips: string[];
  /** Where the card links while the case study is a draft. */
  href: string;
  art: ProjectArtId;
  /** Optional real thumbnail. When set it replaces the CSS art. Import it from src/assets. */
  image?: ImageMetadata;
  imageAlt?: string;
  /** Optional extra link rendered on the thumbnail (for live sites). */
  external?: { href: string; label: string };
}

export const projects: Project[] = [
  {
    slug: 'mank-game-manager',
    title: 'Mank Game Manager',
    meta: 'DESKTOP APP / GAMING',
    year: '2026',
    summary:
      'A Windows game launcher for Freakout Gaming Zone, with Cover Flow browsing and self-built, verified auto-updates.',
    chips: ['Electron + React', '0→1 launch'],
    href: links.portfolio,
    art: 'launcher',
  },
  {
    slug: 'fgz-customer-manager',
    title: 'FGZ Customer Manager',
    meta: 'DESKTOP APP / CRM',
    year: '2026',
    summary:
      'A customer management app for a gaming centre. Database, design system and every screen, designed and built in four phases.',
    chips: ['Design system', 'SQLite'],
    href: links.portfolio,
    art: 'dashboard',
  },
  {
    slug: 'kayora-design-company',
    title: 'Kayora Design Company',
    meta: 'WEBSITE / FRAMER + SEO',
    year: '2026',
    summary: 'A Framer website for a design studio, from brand research to live site. I now run their SEO.',
    chips: ['Framer CMS', 'JSON-LD schema'],
    href: links.portfolio,
    art: 'browser',
    external: { href: links.kayora, label: 'Visit kayoradesign.com' },
  },
];
