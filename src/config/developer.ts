export interface DeveloperSkill {
  name: string;
  category: 'Frontend' | 'Backend & Data' | 'Cloud & Tooling';
  summary: string;
}

export interface DeveloperCapability {
  index: string;
  title: string;
  description: string;
}

export interface DeveloperConfig {
  name: string;
  brand: string;
  title: string;
  portfolioUrl: string;
  githubUrl: string;
  contactEmail: string;
  introParagraphs: [string, string];
  skills: DeveloperSkill[];
  capabilities: DeveloperCapability[];
}

export const DEVELOPER_STORAGE_KEY = 'guzo_developer_overrides_v1';

export const DEVELOPER_CONFIG: DeveloperConfig = {
  name: 'Nahom Debebe',
  brand: 'RAMODA TECHNOLOGIES',
  title: 'Full-Stack Web Developer & Software Developer',
  portfolioUrl: 'https://nahomdebebe.vercel.app/',
  // Insert your GitHub profile URL here, e.g. 'https://github.com/nahomdebebe'
  githubUrl: '',
  contactEmail: 'nahomdebebe2026@gmail.com',
  introParagraphs: [
    'Designed and developed by Nahom Debebe, a full-stack software developer passionate about creating modern web applications, intuitive user experiences and practical digital solutions.',
    'Through independent software development and professional project experience, I build responsive websites, e-commerce platforms, management systems and interactive applications.',
  ],
  skills: [
    {
      name: 'HTML5',
      category: 'Frontend',
      summary: 'Semantic document architecture and accessible markup.',
    },
    {
      name: 'CSS3',
      category: 'Frontend',
      summary: 'Responsive layout systems, grid compositions, and refined transitions.',
    },
    {
      name: 'JavaScript',
      category: 'Frontend',
      summary: 'Modern ES modules, asynchronous workflows, and browser APIs.',
    },
    {
      name: 'TypeScript',
      category: 'Frontend',
      summary: 'Strongly typed domain models and maintainable application architecture.',
    },
    {
      name: 'React.js',
      category: 'Frontend',
      summary: 'Modular hooks, component composition, and interactive interfaces.',
    },
    {
      name: 'Tailwind CSS',
      category: 'Frontend',
      summary: 'Consistent design tokens, dark/light theming, and adaptive layouts.',
    },
    {
      name: 'Node.js',
      category: 'Backend & Data',
      summary: 'Scalable server runtimes, API services, and backend tooling.',
    },
    {
      name: 'Python',
      category: 'Backend & Data',
      summary: 'Clean backend logic, automation scripts, and data processing.',
    },
    {
      name: 'REST APIs',
      category: 'Backend & Data',
      summary: 'Structured endpoint contracts, validation, and client integration.',
    },
    {
      name: 'PostgreSQL',
      category: 'Backend & Data',
      summary: 'Relational schema design, indexing, and reliable transactions.',
    },
    {
      name: 'MySQL',
      category: 'Backend & Data',
      summary: 'Structured relational data modeling for management platforms.',
    },
    {
      name: 'Firebase',
      category: 'Cloud & Tooling',
      summary: 'Authentication, real-time cloud data sync, and hosting.',
    },
    {
      name: 'Git',
      category: 'Cloud & Tooling',
      summary: 'Clean branching workflows, version history, and release discipline.',
    },
    {
      name: 'GitHub',
      category: 'Cloud & Tooling',
      summary: 'Collaborative code reviews, issue tracking, and CI pipelines.',
    },
  ],
  capabilities: [
    {
      index: '01.',
      title: 'Responsive Websites',
      description:
        'Editorial and commercial web experiences engineered for clarity, speed, and consistent usability across phones, tablets, and desktop monitors.',
    },
    {
      index: '02.',
      title: 'E-Commerce Platforms',
      description:
        'Structured product catalogs, intuitive filtering, cart workflows, and reliable storefront architectures designed for real-world commerce.',
    },
    {
      index: '03.',
      title: 'Management Systems',
      description:
        'Practical operational dashboards, role-aware workflows, and relational database systems tailored to day-to-day business administration.',
    },
    {
      index: '04.',
      title: 'Interactive Applications',
      description:
        'Client-rich tools featuring synchronized maps, stateful planners, smooth transitions, and accessible keyboard-friendly controls.',
    },
  ],
};
