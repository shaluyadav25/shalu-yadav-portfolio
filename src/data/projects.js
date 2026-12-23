import contactShot from '@/assets/projects/contact-management.png'
import fashionMartShot from '@/assets/projects/fashion-mart.png'
import jewelleryShot from '@/assets/projects/jewellery.png'
import solarPanelShot from '@/assets/projects/solar-panel.png'
import taskBoardShot from '@/assets/projects/task-board-pro.png'
import userManagementShot from '@/assets/projects/user-management.png'

export const PROJECTS = [
  {
    slug: 'contact-management-system',
    title: 'Contact Management System',
    category: 'Full Stack MERN',
    featured: true,
    summary:
      'A full-stack contact management application with CRUD functionality for managing contact information.',
    image: contactShot,
    imageAlt: 'Contact Management System web application interface',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/shaluyadav25/complete-CRUD',
    liveUrl: 'https://contact-management-system-frontend-sigma.vercel.app',
    architectureNotes:
      'Built as a decoupled MERN application separating a React client from a Node.js + Express.js REST API connected to MongoDB for persistent contact storage.',
    highlights: [
      'Complete Create, Read, Update, and Delete workflow for contact records.',
      'RESTful API endpoints structured with Express.js and MongoDB persistence.',
      'Clean form input handling and immediate UI feedback on state changes.',
    ],
  },
  {
    slug: 'fashion-mart',
    title: 'Fashion Mart',
    category: 'E-Commerce UI',
    featured: true,
    summary:
      'A modern fashion e-commerce website with a clean interface and responsive design.',
    image: fashionMartShot,
    imageAlt: 'Fashion Mart responsive e-commerce storefront screenshot',
    techStack: ['React.js', 'Tailwind CSS', 'JavaScript'],
    githubUrl: 'https://github.com/shaluyadav25/Fashion-Mart-website',
    liveUrl: 'https://fashion-mart-ashen.vercel.app',
    architectureNotes:
      'Designed with component-driven product sections, mobile-first Tailwind breakpoints, and clear visual hierarchy tailored to retail browsing.',
    highlights: [
      'Responsive editorial storefront hero and product showcase grid.',
      'Navigation bar with search trigger, shopping cart indicator, and account link.',
      'Consistent visual spacing across desktop, tablet, and mobile viewports.',
    ],
  },
  {
    slug: 'jewellery-website',
    title: 'Jewellery Website',
    category: 'Brand Showcase',
    featured: false,
    summary:
      'A visually appealing jewellery website with an elegant product-focused interface.',
    image: jewelleryShot,
    imageAlt: 'Jewellery Website dark editorial storefront screenshot',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/shaluyadav25/Jewellery-website',
    liveUrl: 'https://jewellery-website-blond.vercel.app',
    architectureNotes:
      'Crafted an editorial luxury palette and structured category grid highlighting fine jewellery pieces with restrained typography and clean spacing.',
    highlights: [
      'High-contrast dark editorial layout centered on jewellery photography.',
      'Curated category showcase for necklaces, rings, earrings, and bangles.',
      'Responsive grid layout with balanced whitespace and navigation.',
    ],
  },
  {
    slug: 'solar-panel-website',
    title: 'Solar Panel Website',
    category: 'Landing Experience',
    featured: false,
    summary:
      'A responsive website designed to showcase solar energy solutions.',
    image: solarPanelShot,
    imageAlt: 'Solar Panel Website clean energy hero screenshot',
    techStack: ['React.js', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/shaluyadav25/Solar-Panel-website',
    liveUrl: 'https://solar-panel-website-one.vercel.app',
    architectureNotes:
      'Structured as a conversion-oriented product showcase explaining clean energy benefits, consultation CTAs, and solution highlights.',
    highlights: [
      'Full-bleed hero banner with clear value proposition and consultation CTA.',
      'Sectioned breakdown of solar energy solutions and workflow.',
      'Responsive typography and accessible contrast over imagery.',
    ],
  },
  {
    slug: 'task-board-pro',
    title: 'Task Board Pro',
    category: 'Productivity App',
    featured: false,
    summary:
      'A task management interface for organizing and tracking tasks.',
    image: taskBoardShot,
    imageAlt: 'Task Board Pro dashboard view screenshot',
    techStack: ['React.js', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/shaluyadav25/TaskBoard-Pro',
    liveUrl: 'https://task-board-pro-one.vercel.app',
    architectureNotes:
      'Built a multi-view productivity workspace with dedicated Dashboard, Tasks, and Profile views to organize daily task progress.',
    highlights: [
      'Sidebar navigation separating Dashboard overview, Tasks, and Profile.',
      'Task summary cards tracking total, completed, and pending items.',
      'Clean state updates for managing task status across views.',
    ],
  },
  {
    slug: 'user-management-system',
    title: 'User Management System',
    category: 'Frontend State & API',
    featured: false,
    summary:
      'A user management application demonstrating modern frontend development concepts.',
    image: userManagementShot,
    imageAlt: 'User Management System application screenshot',
    techStack: ['React.js', 'JavaScript', 'RTK Query'],
    githubUrl: 'https://github.com/shaluyadav25/rtk-query-user-management',
    liveUrl: 'https://rtk-query-user-management.vercel.app',
    architectureNotes:
      'Implements structured user creation and listing flows using React and Redux Toolkit Query patterns for predictable API cache synchronization.',
    highlights: [
      'Form-driven user creation with controlled inputs and selection state.',
      'API data fetching and cache invalidation patterns with RTK Query.',
      'Modular React component structure for managing user entries.',
    ],
  },
]
