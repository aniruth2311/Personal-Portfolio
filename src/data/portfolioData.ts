export interface NavSection {
  id: string;
  number: string;
  label: string;
  shortLabel: string;
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  technologies: string[];
}

export interface ProjectStackGroup {
  layer: string;
  items: string[];
}

export interface FeaturedProject {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  problemAndWorkflow?: {
    problem: string;
    roles: { role: string; actions: string[] }[];
    aiCapabilities: string[];
  };
  importantNote?: string;
  stackGroups: ProjectStackGroup[];
  accentHue: 'cobalt' | 'ice' | 'silver';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  level: string;
  degreeOrBoard: string;
  institution: string;
  period: string;
  status?: string;
  transferNote?: string;
  subjects?: string[];
}

export interface CertificationItem {
  id: string;
  number: string;
  title: string;
  focus: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'A. Aniruth',
  initials: 'AA',
  role: 'Full Stack Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'aniruth2311@gmail.com',
  githubUrl: 'https://github.com/aniruth2311',
  linkedinUrl: 'https://www.linkedin.com/in/a-aniruth-4a82b9369/',
  portraitPath: '/assets/aistudio/portrait_no_watermark_518ed500.png',
  heroTagline: "Hi, I'm Aniruth. I turn ideas into digital experiences.",
  heroIntroParagraphs: [
    "I'm a Full Stack Developer who enjoys bringing ideas to life through clean design, thoughtful engineering and interactive web experiences.",
    'I love exploring new technologies, solving real-world problems and building applications that make a difference.',
  ],
  aboutParagraphs: [
    "I'm a Computer Science and Engineering student passionate about building modern web applications and intelligent digital solutions.",
    'I enjoy working across frontend and backend development, exploring AI-powered technologies, and transforming ideas into practical applications.',
    'My interests include full-stack development, software engineering, artificial intelligence, interactive 3D experiences, and solving real-world problems through technology.',
    'I continuously explore new technologies and improve my development skills by building practical projects.',
  ],
} as const;

export const PORTFOLIO_SECTIONS: NavSection[] = [
  { id: 'home', number: '01', label: 'Home', shortLabel: 'Home' },
  { id: 'about', number: '02', label: 'About Me', shortLabel: 'About' },
  { id: 'skills', number: '03', label: 'Technical Skills', shortLabel: 'Skills' },
  { id: 'projects', number: '04', label: 'Featured Projects', shortLabel: 'Projects' },
  { id: 'experience', number: '05', label: 'Experience', shortLabel: 'Experience' },
  { id: 'education', number: '06', label: 'Education', shortLabel: 'Education' },
  { id: 'certifications', number: '07', label: 'Certifications', shortLabel: 'Certifications' },
  { id: 'contact', number: '08', label: 'Contact', shortLabel: 'Contact' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    number: '01',
    title: 'Programming Languages',
    summary: 'Core typed, object-oriented, systems, and relational query languages.',
    technologies: ['Java', 'Python', 'C', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend Development',
    summary: 'Responsive component architectures, styling systems, and modern web interfaces.',
    technologies: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'Angular.js'],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend Development',
    summary: 'RESTful service design, server runtimes, and enterprise application frameworks.',
    technologies: ['Python', 'FastAPI', 'Django', 'Java', 'Spring Boot', 'Node.js'],
  },
  {
    id: 'database',
    number: '04',
    title: 'Database & Data Management',
    summary: 'Relational schema design, persistence engines, and structured query tuning.',
    technologies: ['MySQL', 'PostgreSQL', 'Oracle Database', 'SQLite'],
  },
  {
    id: 'security',
    number: '05',
    title: 'Authentication & Security',
    summary: 'Stateless session verification, authorization boundaries, and access policies.',
    technologies: ['JWT Authentication', 'Role-Based Access Control (RBAC)', 'Spring Security'],
  },
  {
    id: 'datascience',
    number: '06',
    title: 'Data Science & Processing',
    summary: 'Numerical computation, tabular data preparation, and machine learning pipelines.',
    technologies: ['NumPy', 'Pandas', 'Scikit-learn'],
  },
  {
    id: 'api',
    number: '07',
    title: 'API Testing & Documentation',
    summary: 'Endpoint verification, interactive contract schemas, and service integration.',
    technologies: ['Postman', 'Swagger UI', 'REST APIs'],
  },
  {
    id: 'tools',
    number: '08',
    title: 'Development Tools & Version Control',
    summary: 'Integrated development environments, source control, and database administration.',
    technologies: [
      'VS Code',
      'Eclipse',
      'Git',
      'GitHub',
      'MySQL Workbench',
      'Oracle SQL Developer',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'medivision-ai',
    number: '01',
    title: 'MediVision-AI',
    category: 'AI-Powered Preventive Healthcare & Education Platform',
    description:
      'MediVision-AI is a full-stack, AI-integrated preventive healthcare and education platform designed to support health awareness, educational risk assessments, AI assistance, and interactive 3D human anatomy visualization.',
    highlights: [
      'Educational preventive health risk assessments paired with CPU-based machine learning inference and dataset management.',
      'Interactive 3D human anatomy visualization powered by Three.js for visual health education.',
      'Hardened security architecture featuring Role-Based Access Control, Bearer token auth, HMAC-SHA256, Scrypt password hashing, session management, and audit logging.',
      'Dual persistence and resilience layer combining Neon Cloud PostgreSQL with JSON-based local persistence, backup, and recovery.',
      'Automated email communication workflows via Nodemailer, Resend API, and SMTP integration.',
    ],
    importantNote:
      'Educational & Awareness Scope: Presented strictly as an educational and preventive healthcare awareness platform, not as a replacement for professional medical diagnosis or treatment.',
    accentHue: 'cobalt',
    stackGroups: [
      {
        layer: 'Frontend',
        items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js'],
      },
      {
        layer: 'Backend',
        items: ['Node.js', 'Express.js', 'TypeScript', 'REST API Architecture'],
      },
      {
        layer: 'Database & Storage',
        items: [
          'PostgreSQL',
          'Neon Cloud PostgreSQL',
          'JSON-Based Local Persistence',
          'Database Backup and Recovery',
        ],
      },
      {
        layer: 'Authentication & Security',
        items: [
          'Role-Based Access Control',
          'Bearer Token Authentication',
          'HMAC-SHA256',
          'Scrypt Password Hashing',
          'Session Management',
          'Audit Logging',
        ],
      },
      {
        layer: 'AI & Machine Learning',
        items: [
          'Google Gemini API',
          'Python',
          'CPU-Based Machine Learning',
          'Dataset Management',
          'ML Model Training and Inference',
        ],
      },
      {
        layer: '3D Visualization',
        items: ['Three.js', 'Interactive 3D Human Anatomy Visualization'],
      },
      {
        layer: 'Email & Communication',
        items: ['Nodemailer', 'Resend API', 'SMTP Integration'],
      },
      {
        layer: 'Development & Testing',
        items: [
          'VS Code',
          'Git',
          'GitHub',
          'npm',
          'Postman',
          'TypeScript',
          'ESLint',
          'Node.js Test Runner',
          'TSX',
        ],
      },
      {
        layer: 'Deployment',
        items: ['GitHub', 'Render', 'Neon PostgreSQL'],
      },
    ],
  },
  {
    id: 'rescuenet',
    number: '02',
    title: 'RescueNet',
    category: 'AI-Powered Disaster Management & Recovery Platform',
    description:
      'RescueNet is an AI-powered disaster management and recovery platform designed to improve disaster preparedness, incident reporting, rescue coordination, and operational awareness.',
    highlights: [
      'Incident reporting and lifecycle tracking with status management across dedicated User, Admin, and Rescue Team portals.',
      'Virtual Disaster Scenario Generator and interactive 3D Digital Twin disaster simulation built with Three.js, React Three Fiber, and Drei.',
      'Geospatial incident mapping and location-based visualization using Leaflet, OpenStreetMap, and React-Leaflet.',
      'Explainable AI recommendations, knowledge-based retrieval, rule-based AI chatbot, and NLP/ML risk classification (TF-IDF, Logistic Regression, Random Forest).',
      'Operational analytics dashboards with Recharts for disaster statistics and risk distribution visualization.',
    ],
    accentHue: 'ice',
    stackGroups: [
      {
        layer: 'Frontend',
        items: [
          'React.js',
          'JavaScript ES6+',
          'HTML5',
          'CSS3',
          'Tailwind CSS',
          'Vite',
          'React Router DOM',
          'Axios',
          'Lucide React',
        ],
      },
      {
        layer: 'Backend',
        items: [
          'Python',
          'FastAPI',
          'Pydantic',
          'SQLAlchemy',
          'RESTful API Architecture',
          'Uvicorn',
        ],
      },
      {
        layer: 'Database',
        items: ['MySQL', 'MySQL Workbench', 'SQL', 'SQLAlchemy Automap'],
      },
      {
        layer: 'Authentication & Security',
        items: [
          'JWT',
          'Access and Refresh Token Authentication',
          'Argon2 Password Hashing',
          'Role-Based Access Control',
          'Protected Routes',
          'API Authorization',
        ],
      },
      {
        layer: 'AI & Machine Learning',
        items: [
          'Scikit-learn',
          'Pandas',
          'NumPy',
          'Joblib',
          'TF-IDF',
          'Logistic Regression',
          'Random Forest Classifier',
          'StandardScaler',
          'OneHotEncoder',
          'Natural Language Processing',
          'Rule-Based AI Chatbot',
          'Knowledge-Based Retrieval System',
          'Explainable AI Recommendations',
        ],
      },
      {
        layer: '3D & Digital Twin',
        items: [
          'Three.js',
          'React Three Fiber',
          'React Three Drei',
          'WebGL',
          'Interactive 3D Disaster Simulation',
          'Virtual Disaster Scenario Generation',
          '3D Digital Twin Visualization',
        ],
      },
      {
        layer: 'Maps',
        items: [
          'Leaflet',
          'OpenStreetMap',
          'React-Leaflet',
          'Geospatial Incident Mapping',
          'Location-Based Visualization',
        ],
      },
      {
        layer: 'Analytics',
        items: [
          'Recharts',
          'Interactive Charts',
          'Disaster Statistics',
          'Risk Distribution Visualization',
          'Operational Analytics',
        ],
      },
      {
        layer: 'Development & Testing',
        items: [
          'VS Code',
          'Git',
          'GitHub',
          'Postman',
          'MySQL Workbench',
          'Google Chrome',
          'PowerShell',
          'Pytest',
          'FastAPI TestClient',
          'API Testing',
          'Integration Testing',
          'Frontend Functional Testing',
          'Regression Testing',
          'Production Build Verification',
        ],
      },
      {
        layer: 'Deployment',
        items: [
          'Production React Build',
          'FastAPI Production Server',
          'MySQL Production Database',
          'Environment Variable Configuration',
          'Manual Deployment',
        ],
      },
    ],
  },
  {
    id: 'resolveiq-ai',
    number: '03',
    title: 'ResolveIQ-AI',
    category: 'AI-Powered Issue Reporting & Resolution Management Platform',
    description:
      'ResolveIQ-AI is an AI-powered issue reporting and resolution management platform that helps organizations manage, track, and resolve reported problems efficiently.',
    highlights: [
      'Structured multi-role workflow separating User issue submission & evidence uploads, Admin oversight & assignment, and Staff resolution tracking.',
      'AI-powered classification, priority prediction, potential duplicate detection, resolution suggestions, and conversational AI chatbot assistance.',
      'Interactive SaaS dashboards with Recharts analytics, Framer Motion transitions, and Three.js / React Three Fiber 3D visualizations.',
      'Containerized deployment readiness using Docker and Docker Compose alongside FastAPI, SQLAlchemy, and MySQL.',
    ],
    accentHue: 'silver',
    stackGroups: [
      {
        layer: 'Frontend',
        items: [
          'React.js',
          'Vite',
          'JavaScript',
          'HTML5',
          'CSS3',
          'Bootstrap',
          'Framer Motion',
          'Three.js',
          'React Three Fiber',
          'React Router DOM',
          'Axios',
        ],
      },
      {
        layer: 'Backend',
        items: ['Python', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'RESTful APIs'],
      },
      {
        layer: 'Database',
        items: ['MySQL'],
      },
      {
        layer: 'Authentication & Security',
        items: [
          'JWT Authentication',
          'Password Hashing',
          'Role-Based Access Control',
          'Protected Routes',
        ],
      },
      {
        layer: 'AI',
        items: [
          'Google Gemini API',
          'AI-Powered Issue Classification',
          'Priority Prediction',
          'Duplicate Issue Detection',
          'AI Resolution Suggestions',
          'AI Chatbot',
        ],
      },
      {
        layer: 'Data Visualization',
        items: ['Recharts'],
      },
      {
        layer: 'Development Tools',
        items: ['VS Code', 'Git', 'GitHub', 'Postman', 'MySQL Workbench', 'Swagger UI'],
      },
      {
        layer: 'Deployment & Configuration',
        items: ['Environment Variables', 'Docker', 'Docker Compose', 'Uvicorn', 'npm'],
      },
      {
        layer: 'User Experience',
        items: [
          'Responsive Web Design',
          '3D Visualizations',
          'Framer Motion Animations',
          'Interactive Dashboards',
          'Modern SaaS UI',
        ],
      },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'besant-technologies',
    role: 'Full Stack Developer Intern',
    company: 'Besant Technologies',
    period: '1 June 2026 – 30 June 2026',
    responsibilities: [
      'Worked across frontend, backend, database, and REST API layers.',
      'Built and refined features that made an internal workflow less manual and repetitive.',
      'Debugged and optimized existing modules while following clean coding practices.',
      'Collaborated with the development team to deliver responsive and user-friendly features.',
      'Gained practical exposure to real-world software development workflows and teamwork.',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'agni-college',
    level: 'Current Degree',
    degreeOrBoard: 'B.E. Computer Science and Engineering',
    institution: 'Agni College of Technology',
    period: 'August 2024 – May 2027',
    status: 'Currently Pursuing',
    transferNote:
      'Transferred to Agni College of Technology in August 2024 to continue the B.E. Computer Science and Engineering degree from the second year.',
  },
  {
    id: 'smk-fomra',
    level: 'Previous First-Year Institution',
    degreeOrBoard: 'B.E. Computer Science and Engineering (First Year)',
    institution: 'SMK Fomra Institute of Technology',
    period: 'September 2023 – August 2024',
    transferNote:
      'Completed the first academic year at SMK Fomra Institute of Technology prior to transferring to Agni College of Technology for second-year continuation.',
  },
  {
    id: 'psbb-higher-secondary',
    level: 'Higher Secondary Education',
    degreeOrBoard: 'Senior Secondary Schooling (Class XII)',
    institution: 'P.S.B.B. Senior Secondary School',
    period: 'Completed: 2023',
  },
  {
    id: 'psbb-secondary',
    level: 'Secondary Education',
    degreeOrBoard: 'Secondary Schooling (Class X)',
    institution: 'P.S.B.B. Senior Secondary School',
    period: 'Completed: 2021',
  },
];

export const CERTIFICATION_ITEMS: CertificationItem[] = [
  {
    id: 'web-designing',
    number: '01',
    title: 'Web Designing',
    focus: 'Responsive layouts, semantic markup, visual styling, and modern interface fundamentals.',
  },
  {
    id: 'java-oops',
    number: '02',
    title: 'Java & OOPs',
    focus: 'Object-oriented principles, class hierarchies, encapsulation, polymorphism, and core Java.',
  },
  {
    id: 'dsa',
    number: '03',
    title: 'Data Structures & Algorithms',
    focus: 'Algorithmic problem solving, complexity analysis, and foundational data structures.',
  },
  {
    id: 'python',
    number: '04',
    title: 'Python Programming',
    focus: 'Core Python syntax, modular scripting, data handling, and backend readiness.',
  },
];
