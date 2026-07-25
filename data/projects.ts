import type { Project } from '@/types/project';

const projects: Project[] = [
  {
    id: 'Ventix',
    title: 'Ventix Website',
    description:
      'Service/billing management website with admin and customer roles. Implement user authentication, multi-category search, event browsing, and admin CRUD functions.',
    image: '/images/projects/project1.png',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Vercel', 'Eslint'],
    github: 'https://github.com/dionrezkyoktaf24',
    liveDemo: 'https://ventix-kappa.vercel.app/',
    features: ['Ticket Booking', 'Authentication', 'User Dashboard', 'Digital Ticket', 'Event Detail'],
    challenges: ['Managing Responsive Layouts', 'Organizing a Scalable Codebase', 'Handling Dynamic Event Data' ],
    role: 'Lead frontend engineer and product architect.',
    gallery: ['/images/projects/quantumpay-1.png', '/images/projects/quantumpay-2.png'],
  },
  {
    id: 'PDAM',
    title: 'PDAM Website',
    description:
      'Develop a PDAM management website with a multi-role architecture (Admin & User) to separate system access rights. ',
    image: '/images/projects/project2.png',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel', 'Typescript', 'Shadcn'],
    github: 'https://github.com/dionrezkyoktaf24',
    liveDemo: 'https://aura-design.example.com',
    features: ['Billing management ', 'Smooth scroll animations', 'Responsive multi-device layouts'],
    challenges: ['Building a clean information hierarchy for better navigation.', 'Optimizing performance while handling rich media and content.', 'Organizing complex public information into a clear and intuitive interface.'],
    role: 'Fullstack Developer and UI/UX Designer.',
    gallery: ['/images/projects/auradesign-1.png', '/images/projects/auradesign-2.png'],
  },
  {
    id: 'Design',
    title: 'Ventix Design ',
    description:
      'Designing user flows and wireframes for a web-based ticket booking platform for all events',
    image: '/images/projects/project3.png',
    technologies: ['Stitch', 'Figma',],
    github: 'https://github.com/dionrezkyoktaf24',
    liveDemo: 'https://ventix-kappa.vercel.app/',
    features: ['Ticket Booking', 'Authentication', 'User Dashboard', 'Digital Ticket', 'Event Detail'],
    challenges: ['Designing for Accessibility', 'Responsive UI Planning', 'Building a Consistent Design System'],
    role: 'Product engineer and UI developer.',
    gallery: ['/images/projects/codeflow-1.png', '/images/projects/codeflow-2.png'],
  },
];

export default projects;
