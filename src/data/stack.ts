export interface SkillGroup {
  title: string;
  caption: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Product design',
    caption: 'Find the problem. Shape the product.',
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
    caption: 'Sites that load fast and get found.',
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
    title: 'AI-native build',
    caption: 'From PRD to working software.',
    items: [
      'AI-assisted research',
      'PRDs & build workflows',
      'Claude Code development',
      'Electron desktop apps',
      'React, Vite & Tailwind',
      'Internal tools & B2B dashboards',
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
