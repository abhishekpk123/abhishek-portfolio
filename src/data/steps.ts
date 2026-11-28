export interface Step {
  num: string;
  title: string;
  body: string;
  chips: string[];
}

/** The Method stepper. Written from how the client projects on this site were actually run. */
export const steps: Step[] = [
  {
    num: '01',
    title: 'Discover',
    body: 'Find out how the work is done today, in Excel, on paper or from memory, and where it goes wrong. The old records usually tell you more than the brief does.',
    chips: ['Client calls', 'Old records', 'Problem statement'],
  },
  {
    num: '02',
    title: 'Define',
    body: 'Write the PRD before drawing anything: who uses it, the business rules, and what is out of scope. Every open question gets a number and a written answer.',
    chips: ['PRD', 'Business rules', 'Decision log'],
  },
  {
    num: '03',
    title: 'Design',
    body: 'Screens built from a small component library, so a button behaves the same everywhere. Each screen gets a written spec that lives next to the code.',
    chips: ['Figma', 'Component library', 'Screen specs'],
  },
  {
    num: '04',
    title: 'Prototype',
    body: 'A clickable prototype goes to the client before the real build. Changing a flow is cheap here and expensive later, so this is where the changes happen.',
    chips: ['Clickable prototype', 'Client review', 'Revisions'],
  },
  {
    num: '05',
    title: 'Build',
    body: 'I build it in phases against the PRD, using AI tools to move faster, and I test every phase myself on a throwaway database, never on the client\'s real data.',
    chips: ['Electron + React', 'AI-accelerated', 'Phase tests'],
  },
  {
    num: '06',
    title: 'Support',
    body: 'A signed installer and a plain handover guide, then updates through the app itself. What the client asks for after a week of real use becomes the next release.',
    chips: ['Signed installer', 'In-app updates', 'Release notes'],
  },
];
