export interface Step {
  num: string;
  title: string;
  body: string;
  chips: string[];
}

export const steps: Step[] = [
  {
    num: '01',
    title: 'Discover',
    body: 'Talk to the people who will use it. Study competitors, map the journey, and turn a vague brief into a sharp problem statement.',
    chips: ['Stakeholder interviews', 'Competitor research', 'Journey mapping'],
  },
  {
    num: '02',
    title: 'Define',
    body: 'Write it down before drawing it. A PRD, scope, user flows and a decisions log keep everyone building the same thing.',
    chips: ['PRD writing', 'User flows', 'Scope & decisions'],
  },
  {
    num: '03',
    title: 'Design',
    body: 'Design system first, screens second. Tokens, components and high-fidelity UI in Figma, often in one working session.',
    chips: ['Design systems', 'Figma', 'High-fidelity UI'],
  },
  {
    num: '04',
    title: 'Prototype',
    body: 'Click-through prototypes reviewed with the client. Iterate on real feedback, not on guesses.',
    chips: ['Prototyping', 'Client reviews', 'Usability checks'],
  },
  {
    num: '05',
    title: 'Build',
    body: 'I build what I design. Framer for websites, Electron and React for desktop apps, AI-assisted with Claude Code. Nothing gets lost in handoff.',
    chips: ['Framer', 'Electron + React', 'Claude Code'],
  },
  {
    num: '06',
    title: 'Grow',
    body: 'Launch is the start. SEO, schema markup, live site audits and iteration keep the product earning its keep.',
    chips: ['SEO for Framer', 'JSON-LD schema', 'Site audits'],
  },
];
