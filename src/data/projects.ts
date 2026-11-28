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
  /** Keeps the project off the site until it is ready, without deleting it. */
  hidden?: boolean;
}

const framer = (path: string) => `${links.portfolio.replace(/\/$/, '')}/${path}`;

/** Every project, in display order. The home page shows the `featured` ones. */
const projectList: Project[] = [
  {
    slug: 'gst-billing-application',
    title: 'GST Billing Application',
    client: 'Funtus Kids',
    meta: 'DESKTOP APP / BILLING',
    year: '2026',
    summary:
      "Counter billing for a kids' play area, built around its own packages: GST invoices, birthday bookings with advances, a cash count at Day Close and a backup every night.",
    chips: ['0 tax mismatches in testing', '460 unit tests'],
    art: 'invoice',
    featured: true,
  },
  {
    slug: 'mank-gtms',
    title: 'Mank GTMS',
    client: 'Funtus Kids',
    meta: 'DESKTOP APP / PLAY TIME',
    year: '2026',
    summary:
      "Runs the front desk of a kids' play area: banked play hours on a card, a live timer for every child on the floor, and an alert when time runs out, so every minute played is billed.",
    chips: ['4,459 customers migrated', 'Live since Oct 2026'],
    art: 'sessions',
    featured: true,
  },
  {
    slug: 'fgz-customer-manager',
    title: 'FGZ Customer Manager',
    client: 'Freakout Gaming Zone',
    meta: 'DESKTOP APP / CUSTOMERS',
    year: '2026',
    summary:
      'An offline card and token app for a gaming centre, with eight years of Excel history moved in. Staff type the tokens a customer takes; the app checks the card, deducts and logs it.',
    chips: ['In daily use since May 2026', '15 releases since handover'],
    art: 'dashboard',
    featured: true,
  },
  {
    slug: 'kayora-design-company',
    title: 'Kayora Design Company',
    client: 'Kayora Design Company',
    meta: 'WEBSITE / FRAMER + SEO',
    year: '2026',
    summary: 'A Framer website for a new design studio in Abu Dhabi, then two months of SEO. Google appearances up 85%, and its pitch deck service moved onto page one.',
    chips: ['Framer CMS', '+85% Google appearances'],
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
    client: 'Freakout Gaming Zone',
    meta: 'DESKTOP APP / LAUNCHER',
    year: '2026',
    summary:
      "A game launcher for the same gaming centre: a Cover Flow showcase where staff type a game's name and launch it in one click, instead of hunting through desktop icons.",
    chips: ['3 days to v1.0', 'Shipped remotely'],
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
    // Hidden until NIVA has a summary. Delete this line to show it.
    hidden: true,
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

/** The projects shown on the site (hidden ones left out). */
export const projects = projectList.filter((p) => !p.hidden);

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
