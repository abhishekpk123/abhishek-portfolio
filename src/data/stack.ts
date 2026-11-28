export interface SkillGroup {
  title: string;
  caption: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Product design',
    caption: 'Research, flows and the screens themselves.',
    items: [
      'UX research & synthesis',
      'Design thinking',
      'User flows & wireframes',
      'High-fidelity UI',
      'Design systems & tokens',
      'Dashboards & mobile apps',
    ],
  },
  {
    title: 'Web & Framer',
    caption: 'Framer sites, and getting them found.',
    items: [
      'Framer development',
      'Framer CMS & blogs',
      'SEO for Framer sites',
      'JSON-LD schema markup',
      'DNS & launch setup',
      'Live site audits',
    ],
  },
  {
    title: 'Software build',
    caption: 'Desktop apps, from a written spec to the shop PC.',
    items: [
      'PRDs & decision logs',
      'Claude Code development',
      'Electron desktop apps',
      'React, Vite & Tailwind',
      'SQLite, offline first',
      'Signed installers & in-app updates',
    ],
  },
];

export const tools: { group: string; list: string }[] = [
  { group: 'DESIGN', list: 'Figma / Framer / shadcn/ui' },
  { group: 'BUILD', list: 'Electron / React / Vite / Tailwind / Node.js' },
  { group: 'DATA', list: 'SQLite / electron-store' },
  { group: 'AI', list: 'Claude / Claude Code' },
  { group: 'WORKSPACE', list: 'Notion / GitHub' },
];
