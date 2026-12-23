export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    headline: 'Responsive UI & Component Engineering',
    description:
      'Building accessible, responsive interfaces with semantic markup, utility-first styling, and modular React architectures.',
    span: 'md:col-span-3',
    items: [
      { name: 'HTML5', role: 'Semantic Structure' },
      { name: 'CSS3', role: 'Grid, Flexbox & Layout' },
      { name: 'JavaScript', role: 'ES6+ & Async Logic' },
      { name: 'React.js', role: 'Hooks & Component UI' },
      { name: 'Tailwind CSS', role: 'Design Systems' },
      { name: 'Bootstrap', role: 'Rapid UI Grids' },
      { name: 'Responsive Design', role: 'Mobile-First Breakpoints' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Security',
    headline: 'APIs, Auth & Access Control',
    description:
      'Designing RESTful services with structured routing, token-based authentication, and role-based permissions.',
    span: 'md:col-span-3',
    items: [
      { name: 'Node.js', role: 'Server Runtime' },
      { name: 'Express.js', role: 'Routing & Middleware' },
      { name: 'REST APIs', role: 'CRUD & JSON Contracts' },
      { name: 'JWT Authentication', role: 'Stateless Sessions' },
      { name: 'RBAC', role: 'Role-Based Access Control' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    headline: 'Document Modeling & Persistence',
    description:
      'Structuring NoSQL schemas, data validation, and CRUD operations backed by MongoDB and Mongoose.',
    span: 'md:col-span-3',
    items: [
      { name: 'MongoDB', role: 'NoSQL Document Store' },
      { name: 'Mongoose', role: 'Schemas & Queries' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Workflow',
    headline: 'Version Control & API Testing',
    description:
      'Daily engineering workflow across source control, endpoint verification, and clean editor setups.',
    span: 'md:col-span-3',
    items: [
      { name: 'Git', role: 'Branching & History' },
      { name: 'GitHub', role: 'Collaboration & Hosting' },
      { name: 'VS Code', role: 'Primary IDE' },
      { name: 'Postman', role: 'API Inspection' },
    ],
  },
]
