export const site = {
  name: 'Abhishek P K',
  wordmark: 'abhishek.design',
  role: 'AI-Native Product Designer',
  email: 'abhishekpk638@gmail.com',
  location: 'Kerala, India',
  title: 'Abhishek P K · AI-Native Product Designer (UX/UI) · Figma + Framer',
  description:
    'I design software and then build it myself: desktop apps for shop counters, Framer websites and SEO, for small businesses in India and the UAE.',
  availability: 'Available for new projects',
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
  lead: ['I design software, then build it myself,', 'so what you approve is what ships.'],
  cta: 'See the work',
  captionTop: 'A sketch, taking shape.',
  captionBottom: 'Designed in Figma. Shipped in code.',
} as const;

/** Stats band. `value` is counted, `suffix` stays static. */
export const stats = [
  { value: 4, suffix: '', label: ['Desktop apps', 'built for clients'] },
  { value: 4459, suffix: '', label: ['Customer records', 'moved off Excel'] },
  { value: 2, suffix: '', label: ['Countries:', 'India & UAE'] },
] as const;

export const statsCallout = {
  title: 'Same person, start to finish.',
  body: 'Whoever designs the screens also writes the code, tests it and hands it over.',
} as const;

export const outcomes = {
  label: 'From the work',
  title: ['Numbers from', 'shipped projects.'],
  lead: 'Every figure here comes from a project on this page and its own records. Nothing estimated.',
} as const;

/** Outcome metric tiles. Each one must trace back to a project's records. */
export const metrics = [
  { value: 4459, suffix: '', label: 'customer records moved from three Excel workbooks into Mank GTMS, live at the counter' },
  { value: 62, suffix: ' ms', label: 'slowest bill save in the GST billing app, with three years of bills loaded' },
  { value: 3, suffix: ' days', label: 'from approved requirements to v1.0 of Mank Game Manager, delivered remotely' },
  { value: 15, suffix: '', label: 'releases of FGZ Customer Manager since handover, most installed by the client in the app' },
  { value: 293, suffix: '', label: 'product decisions written down and numbered while building Mank GTMS' },
  { value: 85, suffix: '%', label: 'more Google appearances for Kayora in the second month of SEO' },
] as const;

export const work = {
  label: 'Selected work',
  labelAside: 'Recent client work',
  title: ['Built for the', 'front counter.'],
  footnote: 'All three are built for a single shop PC, offline first, for staff with a queue in front of them.',
  allProjects: 'See all projects',
  buildLog: {
    title: 'Every project',
    body: 'Client software, websites and concept work, from the first projects to the latest.',
    cta: 'See all projects',
  },
} as const;

/** The all-projects page (/work/). */
export const allWork = {
  metaTitle: 'All work · Abhishek P K · AI-Native Product Designer',
  metaDescription:
    'Every project by Abhishek P K: client software and websites, then concept work. Case studies with the real numbers.',
  label: 'All work',
  title: ['Every project,', 'in one place.'],
  lead: 'Client software and websites first, then concept work from before the studio. Case studies open here; concepts open in my Framer portfolio.',
  footnote: 'Have something that should be on this list?',
  cta: 'Start a project',
} as const;

export const method = {
  label: 'How I work',
  title: ['How a project', 'moves.'],
  lead: 'The same six steps on every project. Pick one to see what it involves.',
} as const;

export const path = {
  label: 'The path so far',
  title: ['From product teams', 'to my own studio.'],
  lead: 'I started out designing inside product teams. Now I design and build whole products for clients, through my own studio.',
  studio: {
    label: 'THE STUDIO',
    title: 'You work with me, not an account manager.',
    body: "Mank Studio is a two-person studio I founded. Hire the studio or hire me directly; either way, I'm the one designing and building.",
    cta: 'Start a project',
  },
} as const;

export const stackIntro = {
  title: ['What I bring', 'to a project.'],
  lead: 'The design, the build, and the unglamorous parts that keep software working after launch: backups, updates and moving old data in.',
  toolsLabel: 'TOOLS I SHIP WITH',
} as const;

export const learning = {
  title: ['Courses and', 'certificates.'],
  certsTitle: 'Certifications',
  educationTitle: 'Education',
} as const;

export const contact = {
  title: ['Have something', 'to ', 'build?'],
  lead: "Send me what you have, even if it's a spreadsheet or a voice note. I'll reply with questions, not a pitch.",
  cta: 'Email me',
  linkedin: 'Connect on LinkedIn',
  caseStudies: 'Older case studies (Framer)',
  locationLine: 'Based in Kerala. Working with teams in India, the UAE and the US.',
} as const;
