export const site = {
  name: 'Abhishek P K',
  wordmark: 'abhishek.design',
  role: 'AI-Native Product Designer',
  email: 'abhishekpk638@gmail.com',
  location: 'Kerala, India',
  title: 'Abhishek P K · AI-Native Product Designer (UX/UI) · Figma + Framer',
  description:
    'I design products, then I build them. Product design, Framer websites and AI-assisted development for founders, agencies and small teams in India, the UAE and the US.',
  availability: 'Open to freelance product work',
  copyright: '© 2026 Abhishek P K · Designed and built by me.',
} as const;

export const links = {
  linkedin: 'https://www.linkedin.com/in/abhishekpk638/',
  portfolio: 'https://abhishekpk.framer.ai/',
  resume: 'https://abhishekpk.framer.ai/',
  kayora: 'https://kayoradesign.com',
  mailto: `mailto:${site.email}`,
} as const;

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Method', href: '#method' },
  { label: 'Path', href: '#path' },
  { label: 'Stack', href: '#stack' },
] as const;

export const hero = {
  identity: ['Abhishek P K  -', 'AI-Native Product Designer'],
  title: ['Designed.', 'Then shipped.'],
  lead: [
    'I design products, then I build them.',
    'Research to shipped product for founders, agencies and small teams.',
  ],
  cta: 'Explore my work',
  captionTop: 'A sketch, taking shape.',
  captionBottom: 'Designed in Figma. Shipped in code.',
} as const;

/** Stats band. `value` is counted, `suffix` stays static. */
export const stats = [
  { value: 8, suffix: '+', label: ['Projects', 'shipped'] },
  { value: 3, suffix: '', label: ['Products built', 'end to end'] },
  { value: 2, suffix: '', label: ['Markets:', 'India & UAE'] },
] as const;

export const statsCallout = {
  title: 'Design meets build.',
  body: 'A product designer who also ships the working version.',
} as const;

export const outcomes = {
  label: 'Outcomes',
  title: ['AI-native.', 'A workflow, not a label.'],
  lead: 'What it means in practice: you get to a working product faster, and spend less doing it.',
} as const;

/** Outcome metric tiles. */
export const metrics = [
  { value: 8, suffix: '+', label: 'projects shipped for clients in India and the UAE' },
  { value: 2, suffix: ' days', label: 'for research and synthesis that used to take a week' },
  { value: 1, suffix: ' session', label: 'from wireframe to high-fidelity UI' },
  { value: 3, suffix: '', label: 'products shipped end to end in the past year' },
  { value: 0, suffix: '', label: 'details lost in handoff, because I build what I design' },
  { value: 5, suffix: '', label: 'certifications across UX, design thinking and cloud' },
] as const;

export const work = {
  label: 'Selected work',
  labelAside: 'Real clients. Live products.',
  title: ['Less handoff.', 'More shipped.'],
  footnote: 'Different domains. The same instinct: find the right problem, then build it.',
  allProjects: 'Explore all projects',
  buildLog: {
    title: 'Build log',
    count: '/8+',
    body: 'The complete collection of shipped products, sites and experiments.',
    cta: 'Open collection',
  },
} as const;

/** The all-projects page (/work/). */
export const allWork = {
  metaTitle: 'All work · Abhishek P K · AI-Native Product Designer',
  metaDescription:
    'Every project by Abhishek P K: client software, websites and self-initiated design concepts, from research to shipped product.',
  label: 'All work',
  title: ['The build log.', 'Every project.'],
  lead: 'Client products, websites and self-initiated concepts, in order. Case studies open on this site; concepts open in the Framer portfolio.',
  footnote: 'Have something that belongs on this list?',
  cta: 'Start a project',
} as const;

export const method = {
  label: 'How I work',
  title: ['Research in.', 'Product out.'],
  lead: 'Six steps, one loop. Pick a step to see what happens inside it.',
} as const;

export const path = {
  label: 'The path so far',
  title: ['From product teams', 'to my own studio.'],
  lead: 'I started on product design teams, then kept going until I was designing and building whole products for clients myself.',
  studio: {
    label: 'THE STUDIO',
    title: 'You work with me, not an account manager.',
    body: "Mank Studio is a two-person studio I founded. Hire the studio or hire me directly; either way, I'm the one designing and building.",
    cta: 'Start a project',
  },
} as const;

export const stackIntro = {
  title: ['The thinking.', 'And the toolkit.'],
  lead: "Design judgement, a builder's habits, and the tools to turn both into something people can use.",
  toolsLabel: 'TOOLS I SHIP WITH',
} as const;

export const learning = {
  title: ['Built on', 'curiosity.'],
  certsTitle: 'Certifications',
  educationTitle: 'Education',
} as const;

export const contact = {
  title: ['Got an idea', 'worth ', 'shipping?'],
  lead: "Bring me the rough version. I'll take it from research to a live product.",
  cta: "Let's build",
  linkedin: 'Connect on LinkedIn',
  caseStudies: 'Full case studies',
  locationLine: 'Based in Kerala. Working with teams in India, the UAE and the US.',
} as const;
