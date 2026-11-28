export interface Role {
  num: string;
  dates: string;
  company: string;
  title: string;
  location: string;
  /** Description. Text wrapped in [brackets] is a placeholder and renders muted italic. */
  body: string;
  tags?: string[];
}

export const experience: Role[] = [
  {
    num: '01',
    dates: 'JUN 2026 - PRESENT',
    company: 'Mank Studio',
    title: 'Founder · Freelance Product Designer',
    location: 'Kerala, India · Product design & development',
    body: 'Run a two-person studio for product design and development, Framer websites and video. So far: four desktop apps for a gaming centre and a kids\' playground, and a website plus two months of SEO for a design company in Abu Dhabi.',
    tags: ['4 desktop apps', 'India + UAE clients', 'Design + build'],
  },
  {
    num: '02',
    dates: 'MAR 2026 - JUN 2026',
    company: 'Irokob Studio',
    title: 'UX UI Designer',
    location: 'Dehradun, Uttarakhand',
    body: '[Add one line on what you designed here, and one result it led to.]',
  },
  {
    num: '03',
    dates: 'OCT 2025 - DEC 2025',
    company: 'Elevate Labs',
    title: 'UI UX Designer',
    location: 'Bengaluru, Karnataka',
    body: '[Add one line on what you designed here, and one result it led to.]',
  },
  {
    num: '04',
    dates: 'JUL 2025 - SEP 2025',
    company: 'Zidio Development',
    title: 'UX UI Designer',
    location: 'Bengaluru, Karnataka',
    body: '[Add one line on what you designed here, and one result it led to.]',
  },
];
