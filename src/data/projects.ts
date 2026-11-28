import type { ImageMetadata } from 'astro';
import { links } from './site';

export type ProjectArtId =
  | 'launcher'
  | 'dashboard'
  | 'browser'
  | 'invoice'
  | 'sessions'
  | 'procure'
  | 'phone'
  | 'finance';

export interface Project {
  slug: string;
  title: string;
  /** Who it was for. Omit for self-initiated work. */
  client?: string;
  meta: string;
  year?: string;
  summary: string;
  chips: string[];
  art: ProjectArtId;
  /** Shown in Selected work on the home page (the first three, in list order). */
  featured?: boolean;
  /**
   * Where the card links while there is no published case study, for example a page in the
   * Framer portfolio. Without it (and without a published case study) the card is not a link.
   */
  href?: string;
  /** Optional real thumbnail. When set it replaces the CSS art. Import it from src/assets. */
  image?: ImageMetadata;
  imageAlt?: string;
  /** Optional extra link rendered on the thumbnail (for live sites). */
  external?: { href: string; label: string };
}

const framer = (path: string) => `${links.portfolio.replace(/\/$/, '')}/${path}`;

/** Every project, in display order. The home page shows the `featured` ones. */
export const projects: Project[] = [
  {
    slug: 'gst-billing-application',
    title: 'GST Billing Application',
    client: 'Funtus Play Zone',
    meta: 'DESKTOP APP / BILLING',
    year: '2026',
    summary:
      'GST billing for Funtus Play Zone, an indoor play area in Bengaluru: CGST and SGST split, HSN and SAC codes, credit notes and refunds, shipped as versioned releases.',
    chips: ['GST invoicing', 'Versioned releases'],
    art: 'invoice',
    featured: true,
  },
  {
    slug: 'mank-gtms',
    title: 'Mank GTMS',
    client: 'Funtus Play Zone',
    meta: 'DESKTOP APP / OPERATIONS',
    year: '2026',
    summary:
      'A play-session manager for Funtus Play Zone: timed sessions with 10-minute warnings, expiry alarms, PIN-gated money actions and nightly backups. Live since October 2026.',
    chips: ['Design + build', '4,700+ customers'],
    art: 'sessions',
    featured: true,
  },
  {
    slug: 'fgz-customer-manager',
    title: 'FGZ Customer Manager',
    client: 'Freakout Game Zone',
    meta: 'DESKTOP APP / CRM',
    year: '2026',
    summary:
      'A customer management app for Freakout Game Zone, a gaming centre. Database, design system and every screen, designed and built in four phases.',
    chips: ['Design system', 'SQLite'],
    art: 'dashboard',
    featured: true,
  },
  {
    slug: 'kayora-design-company',
    title: 'Kayora Design Company',
    client: 'Kayora Design Company',
    meta: 'WEBSITE / FRAMER + SEO',
    year: '2026',
    summary: 'A Framer website for a design studio, from brand research to live site. I now run their SEO.',
    chips: ['Framer CMS', 'JSON-LD schema'],
    art: 'browser',
    external: { href: links.kayora, label: 'Visit kayoradesign.com' },
  },
  {
    slug: 'apparel-procure',
    title: 'Apparel Procure',
    meta: 'DASHBOARD / B2B CONCEPT',
    year: '2025',
    summary:
      'A concept B2B dashboard for apparel procurement managers: PO tracking, supplier scorecards and AI demand alerts. Solo, five weeks.',
    chips: ['UX research', 'Design system'],
    art: 'procure',
    href: framer('apparel-procure'),
  },
  {
    slug: 'mank-game-manager',
    title: 'Mank Game Manager',
    client: 'Freakout Game Zone',
    meta: 'DESKTOP APP / GAMING',
    year: '2026',
    summary:
      'A Windows game launcher for Freakout Game Zone, with Cover Flow browsing and self-built, verified auto-updates.',
    chips: ['Electron + React', '0→1 launch'],
    art: 'launcher',
  },
  {
    slug: 'niva',
    title: 'NIVA',
    meta: 'APP DESIGN',
    summary: '[Add a one-line summary for NIVA.]',
    chips: ['App design'],
    art: 'phone',
    href: framer('works'),
  },
  {
    slug: 'growbit',
    title: 'GrowBit',
    meta: 'MOBILE APP / CONCEPT',
    year: '2025',
    summary:
      'A personal development app for students and young professionals that brings wellbeing, fitness, learning and habits into one place. My first project, solo.',
    chips: ['User research', 'Usability testing'],
    art: 'phone',
    href: framer('growbit'),
  },
  {
    slug: 'expense-tracker',
    title: 'Expense Tracker',
    meta: 'DASHBOARD / PERSONAL FINANCE',
    year: '2025',
    summary:
      'A personal finance dashboard for tracking spending and budgets, built around clear charts and a calm, distraction-free layout.',
    chips: ['Data visualisation', 'Dashboard design'],
    art: 'finance',
    href: framer('expense-tracker'),
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
