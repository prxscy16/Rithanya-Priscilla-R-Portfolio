export const PROFILE = {
  name: 'Rithanya Priscilla R',
  shortGreeting: "Hello, I'm Rithanya Priscilla.",
  headline: 'Turning Ideas Into Intelligent Digital Experiences.',
  subtitle: 'Software Developer | AI Developer | MCA Student',
  intro:
    "I'm an MCA student passionate about building meaningful digital experiences through technology. I enjoy combining web development, artificial intelligence, and data analytics to create practical solutions.",
  availability: 'Open to Software & AI Opportunities',
  location: 'Madurai, Tamil Nadu, India',
  email: 'rithanyapriscilla@gmail.com',
  phone: '+91 7339436684',
  linkedin: 'https://www.linkedin.com/in/rithanya-priscilla-r-43303b285/',
  // Replace `portraitUrl` with your image path (e.g. '/portrait.jpg' after adding portrait.jpg to /public)
  portraitUrl: '/resume.PNG',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Creative Problem Solver',
    detail: 'Bridging structured algorithms with thoughtful human-centered design.',
  },
  {
    title: 'Continuous Learner',
    detail: 'Exploring emerging AI architectures, analytics tooling, and modern web craft.',
  },
  {
    title: 'Team Collaborator',
    detail: 'Experienced in agile SDLC workflows, code reviews, and shared delivery.',
  },
  {
    title: 'Technology Enthusiast',
    detail: 'Passionate about building software that delivers practical real-world impact.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    tagline: 'Core algorithmic & application foundations',
    iconName: 'Code2',
    skills: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'PHP'],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    tagline: 'Intelligent modeling & insight discovery',
    iconName: 'BrainCircuit',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Recommendation Systems',
      'Data Analytics',
      'Exploratory Data Analysis',
    ],
  },
  {
    id: 'libraries',
    title: 'Libraries & Tools',
    tagline: 'Data wrangling & executive visualization',
    iconName: 'BarChart3',
    skills: ['Pandas', 'NumPy', 'Jupyter Notebook', 'Power BI', 'Tableau'],
  },
  {
    id: 'web',
    title: 'Web Development',
    tagline: 'Responsive interfaces & full-stack systems',
    iconName: 'Globe',
    skills: ['HTML', 'CSS', 'React.js', 'ASP.NET', 'PHP'],
  },
  {
    id: 'database',
    title: 'Database',
    tagline: 'Structured relational data modeling',
    iconName: 'Database',
    skills: ['MySQL'],
  },
  {
    id: 'other',
    title: 'Other Tools',
    tagline: 'Embedded, mobile & engineering workflow',
    iconName: 'Wrench',
    skills: ['Android Studio', 'Arduino', 'Git', 'VS Code', 'SDLC'],
  },
];

export const EXPERIENCES = [
  {
    id: 'gateway',
    role: 'Data Analytics Intern',
    company: 'Gateway Software Solutions, Coimbatore',
    period: 'May 2026 – June 2026',
    project: 'AI-Based Job Market Analytics',
    highlights: [
      'Analyzed datasets using Python, Pandas, and NumPy.',
      'Performed data cleaning and EDA using Jupyter Notebook.',
      'Created interactive Power BI and Tableau dashboards.',
      'Explored employment trends and skill demands.',
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'Jupyter Notebook', 'Power BI', 'Tableau'],
  },
  {
    id: 'ecareerpluz',
    role: 'Web Development Intern',
    company: 'E-careerpluz Infotech Private Limited',
    period: 'June 2024 – July 2024',
    project: 'Online Learning Platform',
    highlights: [
      'Developed frontend modules using HTML, CSS, JavaScript, and PHP.',
      'Built modules for an Online Learning Platform.',
      'Worked in a team-based SDLC workflow.',
      'Fixed bugs and optimized application performance.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SDLC'],
  },
];

export const PROJECTS = [
  {
    id: 'student-id',
    number: '01',
    title: 'Student ID Card Generation System',
    subtitle: 'Fatima College, Madurai',
    category: 'Institutional Automation',
    description:
      'A web application designed to automate student identity card generation for college management.',
    features: [
      'Bulk student data import from Excel',
      'Barcode integration',
      'Digital signature integration',
      'PDF export',
      'Automated ID card generation',
    ],
    techStack: ['PHP', 'MySQL', 'Excel Import', 'Barcode', 'PDF Export', 'HTML/CSS'],
    visualTheme: 'burgundy-editorial',
    statusNote: 'Deployed for Fatima College management workflow. Repository / live preview link can be attached here.',
  },
  {
    id: 'gandhi-seva',
    number: '02',
    title: 'Gandhi Seva Samithi – Community Support Portal',
    subtitle: '2025–2026',
    category: 'Social Impact Web Platform',
    description:
      'A dynamic NGO website designed to support community engagement and social welfare activities.',
    features: [
      'Volunteer registration',
      'Donation module',
      'Elder adoption module',
      'MySQL database integration',
      'SMTP email integration',
      'Responsive user interface',
    ],
    techStack: ['PHP', 'MySQL', 'HTML', 'JavaScript', 'SMTP Email', 'Responsive UI'],
    visualTheme: 'wine-rose',
    statusNote: 'Full-stack community portal built for Gandhi Seva Samithi. Live URL / repository link placeholder.',
  },
  {
    id: 'job-market',
    number: '03',
    title: 'AI-Based Job Market Analytics',
    subtitle: 'Gateway Software Solutions',
    category: 'Data Analytics & Visualization',
    description:
      'A data analytics project exploring employment trends and skill demands through data analysis and visualization.',
    features: [
      'Data cleaning and preprocessing',
      'Exploratory Data Analysis',
      'Python, Pandas and NumPy',
      'Interactive Power BI and Tableau dashboards',
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Jupyter Notebook', 'Power BI', 'Tableau'],
    visualTheme: 'ivory-burgundy',
    statusNote: 'Analytics & dashboard case study. Interactive workbook / GitHub link placeholder.',
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Fatima College, Madurai',
    period: '2025–2027',
    detail: 'Focus: Artificial Intelligence, Machine Learning, Recommendation Systems.',
  },
  {
    id: 'bsc',
    degree: 'Bachelor of Computer Science',
    institution: 'Lady Doak College, Madurai',
    period: '2022–2025',
    detail: 'Developed an NGO website for Gandhi Seva Samithi.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'sml',
    title: 'Supervised Machine Learning',
    issuer: 'DeepLearning.AI and Stanford',
    code: 'AI • ML',
    note: 'Regression, classification, and gradient-based learning foundations.',
  },
  {
    id: 'matlab',
    title: 'MATLAB Onramp',
    issuer: 'MathWorks',
    code: 'COMPUTING',
    note: 'Numerical computation, matrix workflows, and scientific visualization.',
  },
  {
    id: 'mongodb',
    title: 'MongoDB Certificates',
    issuer: 'MongoDB',
    code: 'DATABASE',
    note: 'Document modeling, CRUD operations, aggregation, and indexing.',
  },
];

export const LANGUAGES = [
  {
    name: 'English',
    native: 'English',
    note: 'Professional & Technical Fluency',
  },
  {
    name: 'Tamil',
    native: 'தமிழ்',
    note: 'Native Proficiency',
  },
];
