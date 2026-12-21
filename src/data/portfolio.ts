import type { TechKey } from '../components/TechIcons';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'medium' | 'hackerrank';
  label: string;
  href: string;
  handle: string;
}

export interface TechItem {
  label: string;
  icon: TechKey;
}

export interface SkillGroup {
  category: string;
  items: TechItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  points: string[];
  tech: TechItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  year: string;
  category: 'Enterprise' | 'Full-Stack' | 'Frontend';
  summary: string;
  tech: TechItem[];
  accent: 'violet' | 'cyan' | 'indigo' | 'emerald' | 'amber' | 'rose';
  previewImage?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const PROFILE = {
  brand: 'Piumi.dev',
  firstName: 'Piumi',
  fullName: 'Piumi Rathnayake',
  role: 'Software Engineer',
  location: 'Badulla, Sri Lanka',
  availability: 'Open to frontend & full-stack roles',
  avatarPath: '/avatar.jpg',
  contactEmailUser: 'piumirathnayake200',
  contactEmailDomain: 'gmail.com',
  education: {
    degree: 'B.Sc. (Hons) IT & Management',
    institution: 'University of Moratuwa',
    period: '2019 – 2024',
  },
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Piumipr',
    handle: '@Piumipr',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/-piumi-rathnayake/',
    handle: 'Piumi Rathnayake',
  },
  {
    id: 'medium',
    label: 'Medium',
    href: 'https://medium.com/@piumir4',
    handle: '@piumir4',
  },
  {
    id: 'hackerrank',
    label: 'HackerRank',
    href: 'https://www.hackerrank.com/profile/Piumir4',
    handle: 'Piumir4',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & Styling',
    items: [
      { label: 'React.js', icon: 'react' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'Next.js', icon: 'nextjs' },
      { label: 'Angular', icon: 'angular' },
      { label: 'Tailwind CSS', icon: 'tailwind' },
      { label: 'shadcn/ui', icon: 'shadcn' },
      { label: 'HTML5', icon: 'html5' },
      { label: 'CSS3', icon: 'css3' },
      { label: 'Bootstrap', icon: 'bootstrap' },
      { label: 'Kendo UI', icon: 'kendo' },
    ],
  },
  {
    category: 'Backend & Databases',
    items: [
      { label: 'Node.js', icon: 'nodejs' },
      { label: 'REST APIs', icon: 'restapi' },
      { label: 'ASP.NET Core', icon: 'dotnet' },
      { label: 'Laravel', icon: 'laravel' },
      { label: 'PHP', icon: 'php' },
      { label: 'MySQL', icon: 'mysql' },
      { label: 'MSSQL', icon: 'mssql' },
      { label: 'Python', icon: 'python' },
      { label: 'Java', icon: 'java' },
    ],
  },
  {
    category: 'Testing & Dev Tools',
    items: [
      { label: 'Git', icon: 'git' },
      { label: 'GitHub', icon: 'github' },
      { label: 'Playwright', icon: 'playwright' },
      { label: 'Selenium', icon: 'selenium' },
      { label: 'Jest', icon: 'jest' },
      { label: 'Cypress', icon: 'cypress' },
      { label: 'Vercel', icon: 'vercel' },
      { label: 'Postman', icon: 'postman' },
      { label: 'Jira', icon: 'jira' },
      { label: 'Azure DevOps', icon: 'azure' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Associate Software Engineer (Full-Stack)',
    company: 'Parallax Technologies',
    period: 'May 2024 – Present',
    type: 'Full-Stack',
    points: [
      'Ship full-stack React, TypeScript & Tailwind apps for Trans Express Projects.',
      'Build & integrate Laravel + MySQL APIs, responsive interfaces, and peer reviews.',
    ],
    tech: [
      { label: 'React', icon: 'react' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Tailwind', icon: 'tailwind' },
      { label: 'Laravel', icon: 'laravel' },
      { label: 'MySQL', icon: 'mysql' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'blue-palm-booking',
    title: 'Blue Palm Mirissa — Booking System',
    context: 'Personal · GitHub Pages',
    year: '2026',
    category: 'Frontend',
    summary:
      'Beachfront boutique hotel website and room booking experience with direct WhatsApp reservations.',
    tech: [
      { label: 'React', icon: 'react' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Vite', icon: 'vite' },
      { label: 'CSS3', icon: 'css3' },
    ],
    accent: 'cyan',
    previewImage: '/projects/blue-palm-mirissa.jpg',
    liveUrl: 'https://piumipr.github.io/booking-System/',
    repoUrl: 'https://github.com/Piumipr/booking-System',
  },
  {
    id: 'enterprise-platforms',
    title: 'Trans Express Projects',
    context: 'Parallax Technologies',
    year: '2024 – Present',
    category: 'Enterprise',
    summary:
      'Enterprise logistics and courier workflow portals built with React, TypeScript, Tailwind CSS, Laravel & MySQL.',
    tech: [
      { label: 'React', icon: 'react' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Tailwind', icon: 'tailwind' },
      { label: 'Laravel', icon: 'laravel' },
      { label: 'MySQL', icon: 'mysql' },
    ],
    accent: 'violet',
  },
  {
    id: 'sfa-dashboard',
    title: 'SFA BI Dashboard',
    context: 'Axienta (Pvt) Ltd',
    year: '2022',
    category: 'Enterprise',
    summary: 'Real-time sales force analytics dashboard powered by Angular, Kendo UI & ASP.NET Core.',
    tech: [
      { label: 'Angular', icon: 'angular' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Kendo UI', icon: 'kendo' },
      { label: 'ASP.NET', icon: 'dotnet' },
      { label: 'MSSQL', icon: 'mssql' },
    ],
    accent: 'cyan',
  },
  {
    id: 'field-sales-system',
    title: 'Field Sales Management',
    context: 'Team Lead · UoM',
    year: '2021',
    category: 'Full-Stack',
    summary: 'Web & mobile sales platform with Laravel APIs, React Native app, and Google location APIs.',
    tech: [
      { label: 'Laravel', icon: 'laravel' },
      { label: 'React Native', icon: 'reactnative' },
      { label: 'MySQL', icon: 'mysql' },
      { label: 'Bootstrap', icon: 'bootstrap' },
    ],
    accent: 'emerald',
  },
  {
    id: 'library-management',
    title: 'Online Library System',
    context: 'University Project',
    year: '2021',
    category: 'Full-Stack',
    summary: 'Full-stack catalog and lending web app with authentication and role-based access control.',
    tech: [
      { label: 'Laravel', icon: 'laravel' },
      { label: 'PHP', icon: 'php' },
      { label: 'MySQL', icon: 'mysql' },
      { label: 'Bootstrap', icon: 'bootstrap' },
    ],
    accent: 'amber',
  },
];
