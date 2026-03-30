
// Seed data for all sections — used as fallback when no MongoDB is connected
export const SECTIONS = ['About', 'Projects', 'Skills', 'Experience', 'Contact'];

export const sectionIcons = {
  About: '👤',
  Projects: '🎮',
  Skills: '⚡',
  Experience: '📋',
  Contact: '✉️',
};

export const aboutData = {
  bio: "I'm Chris Gurung, a Full-Stack Developer passionate about building performant, elegant web applications. I love turning complex problems into simple, beautiful solutions.",
  highlights: [
    { value: '2+', label: 'Years Experience' },
    // { value: '30+', label: 'Projects Delivered' },
    { value: '10+', label: 'Technologies' },
    { value: '∞', label: 'Curiosity' },
  ],
  stack: [{ title: "ReactJs", image: "./react.svg", subtitle: "React" }],
};

export const projectsData = [
  {
    id: 'p1',
    title: 'E-Commerce Platform',
    subtitle: 'Full-stack marketplace',
    description: 'A complete e-commerce solution with real-time inventory, payment processing via Stripe, and an admin dashboard. Built for scale with microservices architecture.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Redis'],
    image: '/ci.png',
    color: '#162447',
    year: '2026',
  },
  {
    id: 'p2',
    title: 'AI Chat Application',
    subtitle: 'Real-time messaging with AI',
    description: 'A real-time chat application with AI-powered responses, message threading, and file sharing. Uses WebSocket for instant communication.',
    tags: ['React', 'Socket.IO', 'OpenAI', 'Express', 'PostgreSQL'],
    image: '/project-chat.jpg',
    color: '#162447',
    year: '2025',
  },
  {
    id: 'p3',
    title: 'Task Management System',
    subtitle: 'Collaborative project tool',
    description: 'A Kanban-style task management system with drag-and-drop, real-time collaboration, and analytics dashboard for team productivity.',
    tags: ['React', 'TypeScript', 'Prisma', 'GraphQL', 'Docker'],
    image: '/project-task.jpg',
    color: '#1f1f38',
    year: '2024',
  },
  {
    id: 'p4',
    title: 'Fitness Tracker API',
    subtitle: 'Health data backend',
    description: 'RESTful API for tracking workouts, nutrition, and health metrics. Includes data visualization endpoints and integration with wearable devices.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Chart.js'],
    color: '#1a1a30',
    year: '2024',
  },
  {
    id: 'p5',
    title: 'Portfolio CMS',
    subtitle: 'Custom content system',
    description: 'A headless CMS built specifically for developer portfolios. Features markdown editing, image optimization, and API-first architecture.',
    tags: ['Next.js', 'MDX', 'Cloudinary', 'Vercel'],
    color: '#191930',
    year: '2023',
  },
];

export const skillsData = [
  {
    id: 's1',
    title: 'Frontend',
    subtitle: 'UI & Client-Side',
    skills: [
      { name: 'React', level: 95, image: "./react.svg" },
      { name: 'Next.js', level: 95, image: "./nextjs.svg" },
      { name: 'TypeScript', level: 90, image: "./typescript-circle.svg" },
      { name: 'CSS / Tailwind', level: 92, image: "./tailwindcss.svg" },
    ],
    image: '/skill-frontend.jpg',
    color: '#1e1e3f',
  },
  {
    id: 's2',
    title: 'Backend',
    subtitle: 'Server & APIs',
    skills: [
      { name: 'Node.js / Express', level: 93, image: "./nodejs.svg" },
      { name: 'Nestjs', level: 93, image: "./nestjs.svg" },
      // { name: 'Python / Django', level: 75 },
      { name: 'GraphQL', level: 80, image: "./graphql-vertical.svg" },
      { name: 'REST API', level: 95, image: "./rest-api-icon.svg" },
    ],
    image: '/skill-backend.jpg',
    color: '#1a2040',
  },
  {
    id: 's3',
    title: 'Database',
    subtitle: 'Data & Storage',
    skills: [
      { name: 'MongoDB', level: 90, image: "./mongodb-horizontal.svg" },
      // { name: 'PostgreSQL', level: 85 },
      // { name: 'Redis', level: 78 },
      // { name: 'Prisma ORM', level: 82 },
    ],
    color: '#1a1a3a',
  },
  // {
  //   id: 's4',
  //   title: 'DevOps',
  //   subtitle: 'Infrastructure',
  //   skills: [
  //     { name: 'Docker', level: 80 },
  //     { name: 'AWS / Vercel', level: 85 },
  //     { name: 'CI/CD Pipelines', level: 78 },
  //     { name: 'Linux / Shell', level: 82 },
  //   ],
  //   color: '#181835',
  // },
];

export const experienceData = [
  {
    id: 'e3',
    title: 'Associate Fullstack Developer',
    subtitle: 'CognixInsights (formerly Waterflow Technology)',
    description: 'Developed responsive, pixel-perfect websites for clients across various industries. Specialized in animations and interactive experiences.',
    period: '2024 — Present',
    tags: ['JavaScript', 'ReactJs', 'NextJs', 'NestJs', "NodeJs"],
    color: '#191935',
  },
  {
    id: 'e4',
    title: 'Intern',
    subtitle: 'CognixInsights (formerly Waterflow Technology)',
    description: 'Started my professional journey building WordPress sites and learning modern JavaScript frameworks. Quickly progressed to handling full project deliveries.',
    period: '2024 — November 2024',
    tags: ['JavaScript', 'ReactJs', 'NextJs', 'NestJs', "NodeJs"],
    color: '#181832',
  },
  {
    id: 'e3',
    title: 'Associate Fullstack Developer',
    subtitle: 'CognixInsights (formerly Waterflow Technology)',
    description: 'Developed responsive, pixel-perfect websites for clients across various industries. Specialized in animations and interactive experiences.',
    period: '2024 — Present',
    tags: ['JavaScript', 'ReactJs', 'NextJs', 'NestJs', "NodeJs"],
    color: '#191935',
  },
  {
    id: 'e4',
    title: 'Intern',
    subtitle: 'CognixInsights (formerly Waterflow Technology)',
    description: 'Started my professional journey building WordPress sites and learning modern JavaScript frameworks. Quickly progressed to handling full project deliveries.',
    period: '2024 — November 2024',
    tags: ['JavaScript', 'ReactJs', 'NextJs', 'NestJs', "NodeJs"],
    color: '#181832',
  },
  {
    id: 'e3',
    title: 'Associate Fullstack Developer',
    subtitle: 'CognixInsights (formerly Waterflow Technology)',
    description: 'Developed responsive, pixel-perfect websites for clients across various industries. Specialized in animations and interactive experiences.',
    period: '2024 — Present',
    tags: ['JavaScript', 'ReactJs', 'NextJs', 'NestJs', "NodeJs"],
    color: '#191935',
  },
  {
    id: 'e4',
    title: 'Intern',
    subtitle: 'CognixInsights (formerly Waterflow Technology)',
    description: 'Started my professional journey building WordPress sites and learning modern JavaScript frameworks. Quickly progressed to handling full project deliveries.',
    period: '2024 — November 2024',
    tags: ['JavaScript', 'ReactJs', 'NextJs', 'NestJs', "NodeJs"],
    color: '#181832',
  },
];

export const contactData = {
  email: 'chris@example.com',
  github: 'https://github.com/chrisgurung',
  linkedin: 'https://linkedin.com/in/chrisgurung',
  twitter: 'https://twitter.com/chrisgurung',
};
