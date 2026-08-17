export type Project = {
  slug: string
  name: string
  summary: string
  image?: string
  technologies: string[]
  github?: string
  live?: string
  overview: string
  problem: string
  solution: string
  role: string
  challenges: string[]
  architecture: string
  features: string[]
  screenshots: string[]
  outcome: string
  collaborators?: string[]
}

export const projects: Project[] = [
  {
    slug: 'digital-creative-infrastructure-platform',
    name: 'DCIP Online',
    summary: 'A self-directed digital learning platform where students in rural Rwandan secondary schools develop skills in music, visual arts, and graphic design using existing computer laboratories.',
    image: '/projects/dcip-online.png',
    github: 'https://github.com/Uchantal/Capstone',
    live: 'https://dcip-rw.online/',
    technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js 20', 'Express', 'MongoDB Atlas', 'Mongoose', 'Cloudinary', 'PWA', 'Service Worker', 'IndexedDB', 'JWT', 'Google Gemini', 'OpenRouter', 'DigitalOcean', 'Nginx', 'PM2', 'Certbot', 'Vitest'],
    overview: 'DCIP provides structured creative learning in guitar, piano, voice and singing, visual arts, and graphic design. Students move through Learn, Practise, and Demonstrate stages before unlocking an open Production Studio.',
    problem: 'Talented students in rural Rwandan secondary schools need structured creative learning, but schools often depend on existing computer laboratories and may have unreliable internet access.',
    solution: 'An offline-capable progressive web application with interactive creative tools, staged learning, student portfolios, engagement scoring, AI feedback, and automatic synchronization after connectivity returns.',
    role: 'CEO and Full Stack Software Engineer, leading product direction, architecture, development, deployment, and AI integration.',
    challenges: ['Offline caching and queued write synchronization', 'Interactive tools for music, visual arts, and graphic design', 'AI fallback handling across multiple model providers', 'Engagement and quality scoring', 'Secure role-based access and student progress tracking'],
    architecture: 'A React PWA communicates with a TypeScript and Express API. MongoDB Atlas stores users, progress, and portfolio records, while Cloudinary stores images and audio. Service workers and IndexedDB support offline access and queued synchronization. Nginx routes production traffic to the frontend and the PM2-managed backend on a DigitalOcean Ubuntu server.',
    features: ['Five creative disciplines', 'Three-stage learning levels', 'Production Studio', 'Student portfolio', 'AI chat and artwork critique', 'Music coaching feedback', 'Offline learning and synchronization', 'Student and administrator dashboards'],
    screenshots: ['/projects/dcip-online.png'],
    outcome: 'A deployed creative learning platform that works online and offline, supports student progress and portfolios, and gives school administrators tools for management and reporting.',
  },
  {
    slug: 'civicvoice-mobile-app',
    name: 'CivicVoice Mobile App',
    github: 'https://github.com/dzuokumor/Civic-voice',
    technologies: ['Flutter', 'Dart', 'BLoC', 'Hydrated BLoC', 'SQLite', 'REST API', 'Secure Storage', 'Localization'],
    summary: 'A privacy-focused mobile and web platform that lets citizens report governance issues anonymously and follow verified reports through public dashboards.',
    overview: 'CivicVoice supports civic engagement and accountability in Sub-Saharan Africa. Citizens can submit governance reports without creating accounts, while moderators verify submissions before approved reports appear publicly.',
    problem: 'Citizens may witness corruption, misuse of funds, or abuse of power but avoid reporting it because they fear retaliation and lack trusted, privacy-focused reporting channels.',
    solution: 'A multilingual reporting platform that separates anonymous citizen submissions from protected moderator workflows, issues tracking references, and publishes verified information without exposing reporter identities.',
    role: 'Documentation and Design Specialist.',
    challenges: ['Protecting reporter privacy', 'Anonymous report tracking', 'Secure evidence and file handling', 'Multilingual mobile experiences', 'Moderator verification workflows'],
    architecture: 'A Flutter application uses BLoC for state management, SQLite for local persistence, secure storage for sensitive device data, and HTTP services for API communication. The repository also includes backend services for data handling and cross-origin API access.',
    features: ['Anonymous issue reporting', 'Reference-code tracking', 'Evidence attachments', 'Location mapping', 'English, French, Kinyarwanda, and Kiswahili support', 'Moderator verification', 'Public dashboards', 'Data filtering and trend analysis'],
    screenshots: [],
    outcome: 'A cross-platform civic technology project designed to increase safe reporting, public accountability, and access to anonymized governance information.',
    collaborators: ['Elyse Marie Uyiringiye', 'John Kwizera', 'David Fechukwu Zuokumor', 'John Obure'],
  },
  {
    slug: 'exam-prep',
    name: 'ExamPrep',
    github: 'https://github.com/Darlington6/exam_prep',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js 24', 'Express', 'MongoDB', 'Azure Cosmos DB', 'JWT', 'Jest', 'Docker', 'GitHub Actions', 'Ansible', 'Terraform', 'Azure'],
    summary: 'A full-stack examination practice platform helping African students prepare through timed questions, instant feedback, and progress tracking.',
    overview: 'ExamPrep allows secondary school, university, and professional certification learners to take multiple-choice practice exams, receive explanations, review previous attempts, and monitor improvement.',
    problem: 'Many African learners depend on printed questions, textbooks, and informal study groups, with limited access to structured digital revision and immediate performance feedback.',
    solution: 'A responsive MERN application with student and administrator roles, timed exams, automatic scoring, answer explanations, attempt history, and external question API integration.',
    role: 'Frontend engineering, continuous integration, and security.',
    challenges: ['Secure role-based authentication', 'Timed exam sessions and automatic submission', 'Automated testing and container security scanning', 'Infrastructure provisioning and private network deployment', 'Automated deployment through a bastion host'],
    architecture: 'The production architecture is designed to run the React frontend and Express backend in Docker containers on a private Azure virtual machine. Nginx on a public bastion host provides TLS and reverse proxying. Azure Cosmos DB provides the MongoDB-compatible database, Azure Container Registry stores images, Terraform provisions infrastructure, and Ansible deploys through SSH ProxyJump.',
    features: ['Secure registration and authentication', 'Timed practice exams', 'Instant scoring and explanations', 'Attempt history and progress tracking', 'Admin exam and question management', 'External question API integration', 'Password reset email', 'Responsive light and dark themes'],
    screenshots: [],
    outcome: 'A deployment-ready examination platform with automated CI, security scanning, infrastructure provisioning, container delivery, and Azure deployment workflows.',
    collaborators: ['Desmond Tunyinko', 'Nmesoma Solomon Peter', 'Sharangabo Edouard'],
  },
  {
    slug: 'post-harvest-manager', name: 'Post-Harvest Manager', image: '/projects/post-harvest-manager.png', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Next.js API Routes', 'MongoDB', 'JWT', 'Vercel'], github: 'https://github.com/Uchantal/Final_project', live: 'https://final-project-omega-inky.vercel.app/',
    summary: 'An agriculture technology platform connecting Rwandan farmers with storage facilities, transport providers, and buyers to reduce post-harvest losses.',
    overview: 'Post-Harvest Manager connects farmers, storage providers, transporters, and buyers across one digital agricultural marketplace.',
    problem: 'Post-harvest losses in some Rwandan agricultural value chains can reach 30 percent. Farmers need better access to storage, transport, and buyers after harvesting their crops.',
    solution: 'A role-based platform where farmers list crops, storage providers receive facility bookings, transporters offer vehicles and services, and buyers purchase crops directly.',
    role: 'Full Stack Software Development.',
    challenges: ['Role-based authentication', 'Coordinating four stakeholder types', 'Storage and transport booking workflows', 'Crop and service image handling'],
    architecture: 'A Next.js application uses React for the interface and Next.js API Routes for backend operations. MongoDB stores application data, JWT secures authentication, and the application is deployed on Vercel.',
    features: ['Role-based authentication', 'Crop marketplace', 'Storage facility registration and booking', 'Transport service registration and booking', 'Image uploads', 'Search and filtering', 'Responsive design'],
    screenshots: ['/projects/post-harvest-manager.png'],
    outcome: 'A deployed platform that brings agricultural services and market access into one workflow for Rwandan farmers and service providers.',
  },
]

const projectOrder = [
  'digital-creative-infrastructure-platform',
  'post-harvest-manager',
  'civicvoice-mobile-app',
  'exam-prep',
]

projects.sort((a, b) => projectOrder.indexOf(a.slug) - projectOrder.indexOf(b.slug))
