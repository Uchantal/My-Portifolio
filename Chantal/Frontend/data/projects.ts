export type Project = {
  slug: string; name: string; summary: string; image: string; technologies: string[];
  github?: string; live?: string; overview: string; problem: string; solution: string;
  role: string; challenges: string[]; architecture: string; features: string[];
  screenshots: string[]; outcome: string;
}

export const projects: Project[] = [{
  slug: 'digital-creative-infrastructure-platform',
  name: 'Digital Creative Infrastructure Platform (DCIP)',
  summary: 'An offline-first platform supporting structured creative skills development for secondary-school students in rural Rwanda through existing school computer laboratories.',
  image: '/projects/dcip.svg',
  technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Cloudinary', 'PWA', 'Service Worker', 'IndexedDB', 'REST API', 'JWT', 'AI Integration', 'Nginx', 'PM2'],
  overview: 'DCIP is a resilient learning platform designed for schools where internet access may be slow, expensive, or intermittent.',
  problem: 'Students in rural schools need structured access to digital creative learning, but inconsistent connectivity makes conventional cloud-only learning platforms unreliable.',
  solution: 'An offline-first progressive web application that caches learning content, stores work locally, and synchronizes securely when connectivity returns.',
  role: 'Full-stack engineering across product architecture, frontend, backend APIs, data persistence, offline behavior, deployment, and AI-enabled features.',
  challenges: ['Reliable offline access and background synchronization', 'Conflict-safe data handling between IndexedDB and cloud storage', 'Secure authentication in low-connectivity environments', 'Efficient delivery of media-rich learning content'],
  architecture: 'A React PWA communicates with an Express REST API. IndexedDB and service workers form the offline data layer; MongoDB Atlas and Cloudinary provide cloud persistence. Nginx and PM2 support production delivery and process management.',
  features: ['Offline learning modules', 'Progress synchronization', 'Media asset management', 'Role-based authentication', 'AI-assisted learning features', 'Installable PWA experience'],
  screenshots: ['/projects/dcip.svg'],
  outcome: 'Created a maintainable technical foundation for delivering creative-skills education through existing school infrastructure. Add measured pilot results here when available.',
}]
