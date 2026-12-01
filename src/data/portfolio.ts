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
  scoreLabel: string
  scoreValue: string
  highlights: string[]
}

export const siteConfig = {
  name: 'NB Akiranandan',
  handle: 'NBAkiranandan',
  initials: 'NBA',
  role: 'Software Engineer · MERN Stack Developer',
  location: 'Kurnool, Andhra Pradesh, India',
  phone: '+91 8143588196',
  phoneHref: 'tel:+918143588196',
  email: 'akiranandan638@gmail.com',
  github: 'https://github.com/NBAkiranandan',
  githubHandle: '@NBAkiranandan',
  githubRepos: 'https://github.com/NBAkiranandan?tab=repositories',
  linkedin: 'https://linkedin.com/in/nb-akiranandan',
  linkedinHandle: 'nb-akiranandan',
  siteUrl: 'https://portfolio.nbakiranandan.dev',
  availability: [
    'Seeking Software Engineer / SDE internships or full-time roles',
    'MERN Stack & full-stack web application development',
    'REST APIs, JWT authentication & database schema design',
    'Data Structures & Algorithms (C++ / Java) & Agile SDLC',
  ],
}

export const heroRoles = [
  'MERN Stack Developer',
  'Computer Science Engineering Student',
  'Full-Stack & REST API Engineer',
  'DSA & Core CS Practitioner (C++ / Java)',
]

export const engineeringPillars: EngineeringPillar[] = [
  {
    index: '01',
    title: 'Full-Stack MERN Engineering',
    subtitle: 'MongoDB · Express.js · React.js · Node.js',
    description:
      'Designing and building role-based web applications end-to-end—from MongoDB/Mongoose schemas and JWT-authenticated REST APIs to responsive TypeScript interfaces.',
    tags: ['React.js', 'TypeScript', 'Node.js', 'MongoDB'],
  },
  {
    index: '02',
    title: 'Backend & Enterprise Foundations',
    subtitle: 'Spring Boot · .NET · Hibernate · SQL',
    description:
      'Working across backend ecosystems including Node.js/Express, Java (Spring, Spring Boot, Hibernate, JPA, JDBC, Maven), and .NET with relational and document databases.',
    tags: ['Spring Boot', 'REST APIs', 'SQL & Mongoose', 'JWT Auth'],
  },
  {
    index: '03',
    title: 'Core CS & Problem Solving',
    subtitle: 'DSA · OOP · DBMS · OS · Networks',
    description:
      'Building strong foundations in Data Structures and Algorithms using C++ and Java alongside Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks.',
    tags: ['C++ & Java', 'DSA', 'OOP & DBMS', 'Agile SDLC'],
  },
  {
    index: '04',
    title: 'Engineering Workflows',
    subtitle: 'Git · GitHub · Postman · Linux',
    description:
      'Practicing clean version control with Git/GitHub, API validation with Postman, and Linux-based development workflows across Agile software lifecycles.',
    tags: ['Git & GitHub', 'Postman', 'VS Code', 'Linux'],
  },
]

export const profileMetadata = [
  { label: 'Education', value: 'B.Tech in CSE · Aditya University (8.46 CGPA)' },
  { label: 'Target Role', value: 'Software Engineer / SDE (Intern & Full-Time)' },
  { label: 'Primary Stack', value: 'MERN (React, TypeScript, Node, Express, MongoDB)' },
  { label: 'Backend & Java', value: 'Spring, Spring Boot, Hibernate, JPA, JDBC, .NET' },
  { label: 'Core Languages', value: 'C, C++, Java, C#, Python, JS, TypeScript' },
  { label: 'Location', value: 'Kurnool, Andhra Pradesh, India' },
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages for systems, DSA, backend, and web',
    skills: [
      { name: 'C', context: 'Procedural & memory fundamentals' },
      { name: 'C++', context: 'Data Structures & Algorithms' },
      { name: 'Java', context: 'OOP, DSA & backend services' },
      { name: 'C#', context: '.NET application development' },
      { name: 'Python', context: 'Scripting & problem solving' },
      { name: 'JavaScript', context: 'Full-stack web development' },
      { name: 'TypeScript', context: 'Type-safe frontend & backend' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Component-driven interfaces, state management, and responsive UI',
    skills: [
      { name: 'React.js', context: 'Component architecture & hooks' },
      { name: 'Angular', context: 'Structured SPA framework' },
      { name: 'HTML5', context: 'Semantic web markup' },
      { name: 'CSS3', context: 'Responsive layouts & styling' },
      { name: 'Tailwind CSS', context: 'Utility-first UI systems' },
      { name: 'Zustand', context: 'Lightweight client state' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server runtimes, frameworks, REST APIs, and access control',
    skills: [
      { name: 'Node.js', context: 'JavaScript server runtime' },
      { name: 'Express.js', context: 'REST API routing & middleware' },
      { name: 'Spring', context: 'Java enterprise framework' },
      { name: 'Spring Boot', context: 'Production Java microservices' },
      { name: '.NET', context: 'C# backend platform' },
      { name: 'REST APIs', context: 'Resource & endpoint architecture' },
      { name: 'JWT Authentication', context: 'Role-based access control' },
    ],
  },
  {
    id: 'java-backend',
    title: 'Java Backend',
    subtitle: 'JVM persistence, ORM mapping, database connectivity, and builds',
    skills: [
      { name: 'Hibernate', context: 'Object-relational mapping' },
      { name: 'JPA', context: 'Java Persistence API' },
      { name: 'JDBC', context: 'Direct SQL database connectivity' },
      { name: 'Maven', context: 'Build & dependency management' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational and document data modeling, schemas, and queries',
    skills: [
      { name: 'MongoDB', context: 'NoSQL document database' },
      { name: 'SQL', context: 'Relational queries & schema design' },
      { name: 'Mongoose', context: 'MongoDB ODM, schemas & seeding' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core CS Concepts',
    subtitle: 'Computer science fundamentals and software engineering lifecycle',
    skills: [
      { name: 'Data Structures & Algorithms', context: 'Problem solving in C++ & Java' },
      { name: 'OOP', context: 'Modular object-oriented design' },
      { name: 'DBMS', context: 'Relational modeling & normalization' },
      { name: 'Operating Systems', context: 'Processes, memory & concurrency' },
      { name: 'Computer Networks', context: 'Protocols & network architecture' },
      { name: 'SDLC', context: 'End-to-end software lifecycle' },
      { name: 'Agile Methodology', context: 'Iterative collaborative delivery' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Version control, API verification, editors, and OS workflows',
    skills: [
      { name: 'Git', context: 'Distributed version control' },
      { name: 'GitHub', context: 'Source hosting & collaboration' },
      { name: 'Postman', context: 'REST API testing & inspection' },
      { name: 'VS Code', context: 'Primary development environment' },
      { name: 'Linux', context: 'CLI & development workflows' },
    ],
  },
]

export const projects: ProjectItem[] = [
  {
    id: 'devpilot',
    index: '01',
    title: 'DevPilot',
    category: 'Currently Building',
    status: 'active',
    tagline: 'Active software engineering project currently in development',
    problem:
      'Currently designing and building DevPilot as my active engineering focus—iterating on architecture, core workflows, and developer experience.',
    solution:
      'In active development. Repository and live deployment details will be linked here once the initial release milestone is ready.',
    longDescription:
      'DevPilot is an active project I am currently working on. I am focusing on building a clean, modular architecture and dependable engineering foundation before publishing the release.',
    tech: ['TypeScript', 'React.js', 'Node.js', 'In Development'],
    features: [
      'Currently under active design and implementation',
      'Built with clean modular engineering practices',
      'Release & source repository updates forthcoming',
    ],
    architectureNotes: [
      'Active development milestone in progress',
      'Architecture details will be published on release',
    ],
    github: null,
    live: null,
    featured: false,
  },
  {
    id: 'outcome-based-curriculum-portal',
    index: '02',
    title: 'Outcome-Based Curriculum Planning & Mapping Portal',
    category: 'Deployed · MERN Stack',
    status: 'deployed',
    featured: true,
    tagline:
      'Role-based institutional curriculum, syllabus versioning, and CO–PO mapping platform live at Aditya University',
    problem:
      'Academic institutions managing Outcome-Based Education (OBE) need structured coordination across Admins, HODs, Course Coordinators, and Faculty to version syllabi and map Course Outcomes to Program Outcomes accurately across semesters.',
    solution:
      'Built and deployed a role-based full-stack MERN application supporting Admin, HOD, Course Coordinator, and Faculty workflows—featuring JWT-protected REST APIs, syllabus versioning, CO–PO mapping modules, Mongoose schema modeling with data seeding, and semester-wise dynamic rendering in React, TypeScript, Zustand, and Tailwind CSS.',
    longDescription:
      'A production-deployed full-stack MERN platform powering Outcome-Based Education (OBE) workflows at Aditya University. Supports four distinct academic roles (Admin, HOD, Course Coordinator, and Faculty) with JWT-based access control, structured curriculum management, syllabus versioning, CO–PO (Course Outcome–Program Outcome) mapping, Mongoose-backed CRUD and data seeding, and semester-wise dynamic UI rendering.',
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
      'REST APIs with JWT-based authentication and role-specific access control',
      'Curriculum management & syllabus versioning modules',
      'CO–PO (Course Outcome–Program Outcome) mapping workflows',
      'MongoDB schemas with Mongoose, data seeding & CRUD operations',
      'Semester-wise dynamic rendering with React.js, TypeScript, Zustand & Tailwind CSS',
    ],
    architectureNotes: [
      'Live deployment hosted at curriculumportal.adityauniversity.in',
      '4-tier academic RBAC enforced across Express REST endpoints via JWT',
      'Zustand state stores synchronized with semester-wise dynamic views',
    ],
    github: 'https://github.com/NBAkiranandan/OutcomeBasedCurriculumPlanningandMappingPortal',
    live: 'https://curriculumportal.adityauniversity.in/',
  },
  {
    id: 'avvj-cart',
    index: '03',
    title: 'AVVJ Cart — Online Shopping Cart',
    category: 'Java · Swing · SQL',
    status: 'completed',
    featured: false,
    tagline: 'Object-oriented Java Swing desktop shopping cart & order management system',
    problem:
      'Desktop retail and order workflows require reliable product browsing, stateful cart management, and persistent order recording backed by relational storage.',
    solution:
      'Developed a Java Swing desktop application backed by a SQL database via JDBC connectivity, implementing product browsing, cart operations, and persistent order storage with a modular Object-Oriented architecture.',
    longDescription:
      'A Java Swing desktop application for shopping cart and order management backed by a relational SQL database. Uses JDBC connectivity for product browsing, cart state management, and persistent order storage, structured around Object-Oriented Programming principles for maintainability.',
    tech: ['Java', 'Swing', 'SQL', 'JDBC', 'OOP'],
    features: [
      'Interactive Java Swing desktop interface for product browsing',
      'Shopping cart item & quantity management',
      'Persistent order storage backed by SQL via JDBC connectivity',
      'Modular Object-Oriented architecture for clean separation of concerns',
    ],
    architectureNotes: [
      'JDBC persistence layer connecting Java Swing UI to relational SQL tables',
      'OOP encapsulation across product, cart, and order domain classes',
    ],
    github: 'https://github.com/NBAkiranandan/AVVJ_CART',
    live: null,
  },
]

export const educationItems: EducationItem[] = [
  {
    institution: 'Aditya University',
    degree: 'B.Tech in Computer Science Engineering',
    scoreLabel: 'CGPA',
    scoreValue: '8.46',
    highlights: [
      'Focused on Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networks',
      'Built & deployed the Outcome-Based Curriculum Planning and Mapping Portal for university workflows',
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

export const achievements = [
  'Maintained a CGPA of 8.46 in Computer Science Engineering at Aditya University.',
  'Built strong proficiency in Data Structures & Algorithms through consistent problem solving in C++ and Java.',
  'Designed, built, and maintained end-to-end MERN stack applications from MongoDB schema design to React UI.',
]

export const certifications = [
  'C Programming',
  'C++ Programming',
  'Java Programming',
  'Frontend Development (HTML, CSS, JavaScript)',
]
