export interface ProjectItem {
  id: string
  index: string
  title: string
  category: string
  status?: 'active' | 'deployed' | 'completed'
  tagline: string
  problem: string
  solution: string
  longDescription: string
  tech: string[]
  features: string[]
  architectureNotes: string[]
  github: string | null
  live: string | null
  featured?: boolean
}

export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  skills: {
    name: string
    context: string
  }[]
}

export interface EngineeringPillar {
  index: string
  title: string
  subtitle: string
  description: string
  tags: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  period?: string
  scoreLabel: string
  scoreValue: string
  highlights: string[]
}

export interface ExperienceItem {
  role: string
  organization: string
  type: string
  period: string
  projectTitle: string
  github: string
  live: string
  highlights: string[]
}

export const siteConfig = {
  name: 'NB Akiranandan',
  handle: 'NBAkiranandan',
  initials: 'NBA',
  role: 'Software Engineer · Full-Stack & AI Systems',
  location: 'Kurnool, Andhra Pradesh, India',
  phone: '+91 8143588196',
  phoneHref: 'tel:+918143588196',
  email: 'akiranandan638@gmail.com',
  github: 'https://github.com/NBAkiranandan',
  githubHandle: '@NBAkiranandan',
  githubRepos: 'https://github.com/NBAkiranandan?tab=repositories',
  linkedin: 'https://linkedin.com/in/nb-akiranandan',
  linkedinHandle: 'nb-akiranandan',
  domain: 'akiranandan.cv',
  siteUrl: 'https://akiranandan.cv',
  availability: [
    'Seeking Software Engineering and SDE internship opportunities',
    'Full-stack web apps with React, Next.js, Node.js, and Spring Boot',
    'REST API development with PostgreSQL and MongoDB',
    'AI-powered systems with RAG and Agentic AI workflows',
  ],
}

export const heroRoles = [
  'Full-Stack & Java Backend Developer',
  'Computer Science Student (Expected 2028)',
  'Next.js, Spring Boot & MERN Engineer',
  'RAG & Agentic AI Builder',
]

export const engineeringPillars: EngineeringPillar[] = [
  {
    index: '01',
    title: 'Full-Stack & MERN Engineering',
    subtitle: 'Next.js · React.js · Node.js · Express.js',
    description:
      'Leading and building role-based web applications end-to-end—combining TypeScript, React, Next.js, and Tailwind CSS with Express REST APIs, JWT authentication, and MongoDB.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'MERN Stack'],
  },
  {
    index: '02',
    title: 'Java Backend & Databases',
    subtitle: 'Java · Spring Boot · PostgreSQL · MongoDB',
    description:
      'Designing structured backend services and REST APIs using Java, Spring Boot, PostgreSQL, and MongoDB/Mongoose with clean schema design and data seeding.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'SQL & MongoDB'],
  },
  {
    index: '03',
    title: 'AI & Intelligent Systems',
    subtitle: 'RAG · Agentic AI · Codebase Indexing',
    description:
      'Exploring Retrieval-Augmented Generation (RAG) and Agentic AI to index source repositories, retrieve relevant context, and generate code-aware developer responses.',
    tags: ['RAG', 'Agentic AI', 'AI Integration'],
  },
  {
    index: '04',
    title: 'Core CS & Engineering Tooling',
    subtitle: 'DSA · OOP · DBMS · OS · Networks',
    description:
      'Strong grounding in Object-Oriented Programming, Data Structures & Algorithms, DBMS, Operating Systems, and Computer Networks with Git, GitHub, and Postman.',
    tags: ['DSA & OOP', 'DBMS & OS', 'Git & GitHub', 'Postman'],
  },
]

export const profileMetadata = [
  { label: 'Education', value: 'B.Tech CSE · Aditya University (2028) · 8.46 CGPA' },
  { label: 'Internship', value: 'Software Development Intern · Aditya University' },
  { label: 'Backend Stack', value: 'Java, Spring Boot, Node.js, Express.js, REST APIs' },
  { label: 'Frontend Stack', value: 'React.js, Next.js, TypeScript, Tailwind CSS' },
  { label: 'AI & Data', value: 'RAG, Agentic AI, PostgreSQL, MongoDB, SQL' },
  { label: 'Location', value: 'Kurnool, Andhra Pradesh, India' },
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages for backend services, DSA, and web apps',
    skills: [
      { name: 'Java', context: 'Spring Boot backends, Swing & OOP' },
      { name: 'C++', context: 'Data Structures & Algorithms' },
      { name: 'Python', context: 'Scripting & AI workflows' },
      { name: 'JavaScript', context: 'Full-stack web development' },
      { name: 'TypeScript', context: 'Type-safe frontend & APIs' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern React and Next.js interfaces with responsive utility styling',
    skills: [
      { name: 'React.js', context: 'Component architecture & hooks' },
      { name: 'Next.js', context: 'Full-stack React framework' },
      { name: 'HTML', context: 'Semantic document structure' },
      { name: 'CSS', context: 'Responsive layout & styling' },
      { name: 'Tailwind CSS', context: 'Design systems & UI polish' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Production Java and JavaScript server frameworks and API design',
    skills: [
      { name: 'Spring Boot', context: 'Java REST services & architecture' },
      { name: 'Node.js', context: 'JavaScript server runtime' },
      { name: 'Express.js', context: 'REST routing, middleware & JWT auth' },
      { name: 'REST APIs', context: 'Structured endpoints & contracts' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Intelligent Systems',
    subtitle: 'Context-aware retrieval pipelines and intelligent developer tooling',
    skills: [
      { name: 'Retrieval-Augmented Generation (RAG)', context: 'Context indexing & code-aware retrieval' },
      { name: 'Agentic AI', context: 'Autonomous multi-step analysis workflows' },
      { name: 'AI Integration', context: 'Embedding intelligence into full-stack apps' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational and document persistence, schema modeling, and queries',
    skills: [
      { name: 'PostgreSQL', context: 'Relational modeling & structured queries' },
      { name: 'MongoDB', context: 'NoSQL schemas, Mongoose & seeding' },
      { name: 'SQL', context: 'Relational database operations & JDBC' },
    ],
  },
  {
    id: 'tools-cs',
    title: 'Tools & Core CS',
    subtitle: 'Computer science fundamentals and everyday engineering tooling',
    skills: [
      { name: 'Git', context: 'Distributed version control' },
      { name: 'GitHub', context: 'Repository hosting & collaboration' },
      { name: 'Postman', context: 'REST API inspection & testing' },
      { name: 'OOP', context: 'Encapsulation, inheritance & modularity' },
      { name: 'DSA', context: 'Algorithmic problem solving' },
      { name: 'DBMS', context: 'Database design & transactions' },
      { name: 'Operating Systems', context: 'Processes, memory & scheduling' },
      { name: 'Computer Networks', context: 'Protocols & web communication' },
    ],
  },
]

export const experienceItems: ExperienceItem[] = [
  {
    role: 'Software Development Intern',
    organization: 'Aditya University',
    type: 'In-house Internship',
    period: 'May 2026 – June 2026',
    projectTitle: 'Outcome-Based Curriculum Planning and Mapping Portal (OBCPMP)',
    github: 'https://github.com/NBAkiranandan/OutcomeBasedCurriculumPlanningandMappingPortal',
    live: 'https://curriculumportal.adityauniversity.in/',
    highlights: [
      'Led development of a role-based full-stack MERN application supporting Admin, HOD, Course Coordinator, and Faculty workflows.',
      'Developed REST APIs and JWT-based authentication for secure, role-specific access control.',
      'Implemented curriculum management, syllabus versioning, and CO-PO (Course Outcome–Program Outcome) mapping modules.',
      'Designed MongoDB schemas using Mongoose; implemented CRUD operations, data seeding scripts, and semester-wise dynamic rendering.',
      'Built responsive frontend components using React.js, TypeScript, Zustand, and Tailwind CSS.',
    ],
  },
]

export const projects: ProjectItem[] = [
  {
    id: 'devpilot',
    index: '01',
    title: 'DevPilot – AI-Powered GitHub Repository Analysis Platform',
    category: 'In Progress · Full-Stack & AI',
    status: 'active',
    tagline:
      'AI-powered platform indexing GitHub source code with RAG and Agentic AI to help developers understand unfamiliar codebases',
    problem:
      'Onboarding onto unfamiliar GitHub repositories takes significant time when developers have to manually trace cross-file dependencies, entry points, and domain logic.',
    solution:
      'Building a full-stack platform with a Next.js/React frontend, Java Spring Boot backend, and PostgreSQL database—implementing Retrieval-Augmented Generation (RAG) to index source code and retrieve repository context while exploring Agentic AI workflows for intelligent repository analysis.',
    longDescription:
      'DevPilot is an AI-powered GitHub repository analysis platform currently in active development. It indexes GitHub source code and uses Retrieval-Augmented Generation (RAG) alongside Agentic AI exploration to retrieve relevant repository context and generate code-aware responses on top of a Next.js/React frontend, Java Spring Boot backend, and PostgreSQL database.',
    tech: ['Next.js', 'React', 'Java', 'Spring Boot', 'PostgreSQL', 'pgvector', 'RAG', 'Agentic AI'],
    features: [
      'Indexes GitHub source code to help developers understand unfamiliar codebases',
      'Retrieval-Augmented Generation (RAG) pipeline for relevant repository context',
      'Code-aware AI responses grounded in indexed repository files',
      'Exploring Agentic AI capabilities for intelligent repository analysis',
      'Full-stack architecture with Next.js/React, Java Spring Boot, and PostgreSQL',
    ],
    architectureNotes: [
      'Next.js & React frontend communicating with Java Spring Boot REST APIs',
      'PostgreSQL persistence paired with RAG context retrieval & Agentic AI flows',
    ],
    github: 'https://github.com/NBAkiranandan/devpilot',
    live: null,
    featured: false,
  },
  {
    id: 'outcome-based-curriculum-portal',
    index: '02',
    title: 'Outcome-Based Curriculum Planning & Mapping Portal (OBCPMP)',
    category: 'Live Production · In-house Internship',
    status: 'deployed',
    featured: true,
    tagline:
      'Role-based full-stack MERN platform powering curriculum management, syllabus versioning, and CO–PO mapping at Aditya University',
    problem:
      'Academic departments managing Outcome-Based Education (OBE) require coordinated workflows across Admins, HODs, Course Coordinators, and Faculty to version syllabi and map Course Outcomes to Program Outcomes across semesters.',
    solution:
      'Led development of a role-based MERN application featuring JWT-authenticated REST APIs, curriculum management, syllabus versioning, CO–PO mapping modules, Mongoose schemas with CRUD and data seeding scripts, and semester-wise dynamic rendering with React.js, TypeScript, Zustand, and Tailwind CSS.',
    longDescription:
      'Developed during my Software Development Internship at Aditya University (May 2026 – June 2026) and deployed live at curriculumportal.adityauniversity.in. Supports Admin, HOD, Course Coordinator, and Faculty workflows with JWT-based role-specific access control, syllabus versioning, CO-PO mapping modules, Mongoose data modeling & seeding scripts, and responsive Zustand + Tailwind CSS views.',
    tech: [
      'React.js',
      'TypeScript',
      'Zustand',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
    ],
    features: [
      'Role-based workflows for Admin, HOD, Course Coordinator, and Faculty',
      'REST APIs and JWT-based authentication for secure access control',
      'Curriculum management, syllabus versioning, and CO–PO mapping modules',
      'MongoDB schemas with Mongoose, CRUD operations & data seeding scripts',
      'Semester-wise dynamic rendering with React.js, TypeScript, Zustand & Tailwind CSS',
    ],
    architectureNotes: [
      'Deployed live at curriculumportal.adityauniversity.in',
      '4-role academic RBAC enforced across Express REST APIs via JWT',
      'Built during In-house Software Development Internship (May – June 2026)',
    ],
    github: 'https://github.com/NBAkiranandan/OutcomeBasedCurriculumPlanningandMappingPortal',
    live: 'https://curriculumportal.adityauniversity.in/',
  },
  {
    id: 'avvj-cart',
    index: '03',
    title: 'AVVJ Cart – Shopping Cart Application',
    category: 'Java · Swing · JDBC · SQL',
    status: 'completed',
    featured: false,
    tagline:
      'Java Swing desktop shopping application with JDBC/SQL persistence, cart operations, and modular OOP architecture',
    problem:
      'Desktop commerce workflows require an intuitive graphical interface for product browsing, shopping cart management, and reliable relational persistence for customer selections and orders.',
    solution:
      'Developed a Java Swing desktop application integrated with a relational SQL database via JDBC, applying Object-Oriented Programming principles—encapsulation, inheritance, and modular class design—to support product browsing, cart management, and order processing workflows.',
    longDescription:
      'A Java-based desktop shopping application built with Java Swing and backed by a relational SQL database through JDBC. Implements product management, interactive shopping cart operations, and order processing workflows structured around OOP principles including encapsulation, inheritance, and modular class design.',
    tech: ['Java', 'Java Swing', 'JDBC', 'SQL', 'MySQL', 'OOP'],
    features: [
      'Interactive Java Swing GUI for browsing products and managing cart contents',
      'Product management, item selection, and shopping cart operations',
      'Relational SQL database integration via JDBC',
      'OOP architecture using encapsulation, inheritance, and modular class design',
      'Order processing workflows for customer selections and transactions',
    ],
    architectureNotes: [
      'JDBC database connectivity layer backed by relational SQL tables',
      'Modular OOP class hierarchy separating UI, cart state, and order workflows',
    ],
    github: 'https://github.com/NBAkiranandan/AVVJ_CART',
    live: null,
  },
]

export const educationItems: EducationItem[] = [
  {
    institution: 'Aditya University',
    degree: 'B.Tech in Computer Science Engineering',
    period: 'Expected 2028',
    scoreLabel: 'CGPA',
    scoreValue: '8.46',
    highlights: [
      'Coursework & focus across DSA, OOP, DBMS, Operating Systems, and Computer Networks',
      'Completed in-house Software Development Internship building and deploying OBCPMP',
    ],
  },
  {
    institution: 'Narayana Junior College',
    degree: 'MPC (Mathematics, Physics, Chemistry)',
    scoreLabel: 'Score',
    scoreValue: '97.2%',
    highlights: [
      'Strong analytical foundation in mathematics and quantitative problem solving',
    ],
  },
]

export const certifications = [
  'C Programming',
  'C++ Programming',
  'Java Programming',
  'Frontend Development (HTML, CSS, JavaScript)',
]
