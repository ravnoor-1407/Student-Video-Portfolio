export const profile = {
  name: 'Ravnoor Kaur',
  firstName: 'Ravnoor',
  lastName: 'Kaur',
  role: 'Aspiring Software Developer',
  headlineLine1: "Hi, I'm Ravnoor",
  headlineLine2: 'AI & Full-Stack Dev.',
  subtitle:
    'B.Tech CSE (AI & ML) undergraduate at LPU building grounded RAG assistants, fast full-stack web apps, and clean C++ problem-solving systems.',
  location: 'Punjab, India',
  university: 'Lovely Professional University',
  universityShort: 'LPU',
  degree: 'B.Tech CSE (AI & ML)',
  period: '2025 – Present',
  email: 'shineravnoor.2007@gmail.com',
  links: {
    github: 'https://github.com/ravnoor-1407',
    linkedin: 'https://www.linkedin.com/in/ravnoor-kaur-rk2007/',
    editorialPortfolio: 'https://ravnoor-1407.github.io/ravnoor-1407/',
    resume: 'https://ravnoor-1407.github.io/ravnoor-1407/resume.html',
    nyayaLive: 'https://nyaya-sahayak-legal-ai-assistant.vercel.app/',
    driveFolder: 'https://drive.google.com/drive/folders/1qG2SCD3AvDuX7XmUgUDwslBRvFc4QdJK?usp=sharing',
  },
  stats: [
    { value: '8.44', label: 'CGPA · LPU' },
    { value: '2', label: 'Internships' },
    { value: '19', label: 'LeetCode (C++)' },
    { value: '17', label: 'PDF Proofs' },
  ],
  academics: [
    { institution: 'Lovely Professional University', credential: 'B.Tech CSE (AI & ML)', period: '2025 – Present', score: '8.44 CGPA' },
    { institution: 'Swami Sant Dass Public School', credential: 'Class XII · CBSE', period: '2024 – 2025', score: '82%' },
    { institution: 'Swami Sant Dass Public School', credential: 'Class X · CBSE', period: '2022 – 2023', score: '91%' },
  ],
};

export const expertiseItems = [
  {
    number: '01',
    tag: 'RAG · LLMs · NLP',
    title: 'AI & Machine Learning',
    description:
      'Building grounded Retrieval-Augmented Generation assistants with ChromaDB, Gemini, and Groq inference alongside clean preprocessing and evaluation pipelines.',
    highlights: ['ChromaDB RAG', 'FastAPI', 'Scikit-learn'],
    tilt: '-rotate-1',
  },
  {
    number: '02',
    tag: 'React · Node · Express',
    title: 'Full-Stack Development',
    description:
      'Crafting responsive, accessible interfaces in React and Tailwind CSS backed by RESTful Node.js, Express, EJS, and FastAPI services built for clarity and speed.',
    highlights: ['React', 'Tailwind CSS', 'REST APIs'],
    tilt: 'rotate-1',
  },
  {
    number: '03',
    tag: 'C++ · STL · Problem Solving',
    title: 'DSA & Core Engineering',
    description:
      'Practicing readable, complexity-aware C++ solutions across arrays, binary search, linked lists, monotonic stacks, and binary trees — auto-synced via LeetHub.',
    highlights: ['19 Solved', 'C++ STL', 'OOP & SQL'],
    tilt: '-rotate-1',
  },
  {
    number: '04',
    tag: 'Docker · Vercel · GitHub',
    title: 'Cloud & Deployment',
    description:
      'Shipping real projects with Dockerized backends, automated GitHub Actions workflows, GitHub Pages editorial sites, and production Vercel deployments.',
    highlights: ['Docker', 'Vercel', 'GitHub Actions'],
    tilt: 'rotate-1',
  },
];

export const skillGroups = [
  {
    title: 'Languages',
    subtitle: 'Core programming & markup foundations',
    skills: ['Python', 'C++', 'JavaScript', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    title: 'AI / ML & RAG',
    subtitle: 'Grounded assistants & data pipelines',
    skills: ['RAG Pipelines', 'ChromaDB', 'Gemini API', 'Groq', 'NLP', 'Scikit-learn', 'NumPy', 'Pandas'],
  },
  {
    title: 'Frontend & Backend',
    subtitle: 'Modern interfaces & API architecture',
    skills: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'Node.js', 'Express.js', 'EJS', 'REST APIs'],
  },
  {
    title: 'Tools, Cloud & CS',
    subtitle: 'Workflow, shipping & fundamentals',
    skills: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Vercel', 'Postman', 'Data Structures', 'Algorithms'],
  },
];

export const featuredProjects = [
  {
    kicker: 'AI / ML · LEGALTECH · FLAGSHIP',
    title: 'Nyaya Sahayak',
    description:
      'Grounded multilingual AI legal assistant for India’s statutory framework using ChromaDB RAG with inline citations, bail eligibility calculator, and risk scanner across 13 Indian languages (incl. RTL Urdu).',
    tags: ['React', 'FastAPI', 'ChromaDB', 'Gemini', 'Groq', 'Docker'],
    metrics: '13 languages · 139 commits · Live',
    repoUrl: 'https://github.com/ravnoor-1407/Nyaya-Sahayak-Legal-AI-Assistant',
    demoUrl: 'https://nyaya-sahayak-legal-ai-assistant.vercel.app/',
  },
  {
    kicker: 'C++ · ALGORITHMS · AUTO-SYNCED',
    title: 'LeetCode DSA Solutions',
    description:
      'Curated C++ Data Structures & Algorithms solutions auto-synced via LeetHub. Focuses on clean STL patterns across arrays, binary search, linked lists, stacks, monotonic histograms, and tree traversals.',
    tags: ['C++', 'Data Structures', 'Algorithms', 'LeetHub'],
    metrics: '11 Easy · 7 Medium · 1 Hard',
    repoUrl: 'https://github.com/ravnoor-1407/LeetCode-DSA-Solutions',
    leetcodeBar: { easy: 11, medium: 7, hard: 1 },
  },
  {
    kicker: 'FULL-STACK · ARCHIVE · 2026',
    title: 'WebDev Progress Log',
    description:
      'Structured 18-module workspace documenting full-stack growth: responsive clones (Spotify Clone), interactive DOM games (Simon Says), Express REST APIs, server-rendered EJS views, and SQL schemas.',
    tags: ['HTML/CSS', 'JavaScript', 'Node.js', 'Express', 'EJS', 'SQL'],
    metrics: '18 learning modules · MVC · SQL',
    repoUrl: 'https://github.com/ravnoor-1407/WebDev-Progress-Log',
  },
  {
    kicker: 'PYTHON · CLI APPLICATION · 2026',
    title: 'CodeCaffeine',
    description:
      'Terminal-based cafe management system built with Python featuring nested dictionaries for hierarchical menus, loop-based item lookup, input validation, and automated itemized billing.',
    tags: ['Python', 'CLI', 'Data Structures', 'Validation'],
    metrics: 'Terminal workflow · Auto tax & bill calc',
    repoUrl: 'https://github.com/ravnoor-1407/CodeCaffeine',
  },
];

export const systemLogs = [
  {
    title: 'ravnoor-1407 (GitHub Profile)',
    subtitle: 'Editorial README & Pages Workflow',
    badge: 'SVG · Actions',
    url: 'https://github.com/ravnoor-1407/ravnoor-1407',
  },
  {
    title: 'Editorial Web Portfolio',
    subtitle: 'Live Interactive Site & Heatmap',
    badge: 'GitHub Pages',
    url: 'https://ravnoor-1407.github.io/ravnoor-1407/',
  },
  {
    title: 'Interactive Resume',
    subtitle: 'Education, Experience & Credentials',
    badge: 'HTML · Print',
    url: 'https://ravnoor-1407.github.io/ravnoor-1407/resume.html',
  },
];

export const experienceHighlights = [
  {
    role: 'Community Dev Intern',
    org: 'Times of India · Times Foundation',
    period: 'Jun 2025 – Jul 2026',
    detail: 'Led eco drives across 2 govt schools & 250+ students in Critical Thinking Championship.',
  },
  {
    role: 'AI / ML Intern',
    org: 'Uplyx Solutions',
    period: 'June 2026',
    detail: 'Applied ML preprocessing, NumPy/Pandas/Scikit-learn pipelines & model evaluation.',
  },
  {
    role: 'Code-A-Haunt 3.0',
    org: 'CodingBlocks LPU',
    period: 'March 2026',
    detail: 'National-level inter-university hackathon — rapid prototyping & team engineering.',
  },
];

export const certifications = [
  {
    id: '01',
    category: 'AI · IBM',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    date: 'Sep 2026',
    pdfUrl: 'https://drive.google.com/file/d/1VrORM-iCwhU4ZWaEbF6aESBQ-8B8Y7bV/view',
  },
  {
    id: '02',
    category: 'GEN AI · IBM',
    title: 'Generative AI in Action',
    issuer: 'IBM',
    date: 'Sep 2026',
    pdfUrl: 'https://drive.google.com/file/d/1iBJtC7mqYmIU1tKQlfIw6esfLK8dOe85/view',
  },
  {
    id: '03',
    category: 'AGENTIC AI · IBM',
    title: 'Make Agentic AI Work for You',
    issuer: 'IBM',
    date: 'Sep 2026',
    pdfUrl: 'https://drive.google.com/file/d/1J8X789SWl6ZVO_GLbzsh5rGzA0JsoeqM/view',
  },
  {
    id: '04',
    category: 'DATA SCIENCE · IBM',
    title: 'Python for Data Science',
    issuer: 'IBM',
    date: '2026',
    pdfUrl: 'https://drive.google.com/file/d/1ogsdFsf-q6BjJ_kO68K3lDZVJxTiXz-2/view',
  },
  {
    id: '05',
    category: 'INTERNSHIP · ML',
    title: 'AI / ML Internship Certificate',
    issuer: 'Uplyx Solutions',
    date: 'Jun 2026',
    pdfUrl: 'https://drive.google.com/file/d/1U12Pl5kJQiRmeKFYcP81cocZljwUxCKO/view',
  },
  {
    id: '06',
    category: 'TRAINING · ML',
    title: 'Industrial Training in Machine Learning',
    issuer: 'Uplyx Solutions',
    date: 'Jun 2026',
    pdfUrl: 'https://drive.google.com/file/d/1MlGnvtrnAwToLh8NeCAzFoakgiu7Hj1d/view',
  },
  {
    id: '07',
    category: 'INTERNSHIP · CDP',
    title: 'Community Development Project Intern',
    issuer: 'The Times Foundation',
    date: 'Jul 2026',
    pdfUrl: 'https://drive.google.com/file/d/1EMe9KdYVG20m3_5G-McAuxgYWGOjdnYX/view',
  },
  {
    id: '08',
    category: 'CDP · SCHOOL',
    title: 'CDP Appreciation Certificate',
    issuer: 'Government Senior Secondary School, Jagatpur Jattan',
    date: '2026',
    pdfUrl: 'https://drive.google.com/file/d/10WbNrTOZK25Kqf1jMRLJCZmap3WTrNIq/view',
  },
  {
    id: '09',
    category: 'HACKATHON · NATIONAL',
    title: 'Code-A-Haunt 3.0 Participation',
    issuer: 'CodingBlocks LPU',
    date: 'Mar 2026',
    pdfUrl: 'https://drive.google.com/file/d/1TM2eYui0qwjSXseAdKbX_wtyQsGm0Ina/view',
  },
  {
    id: '10',
    category: 'AI · SPRINGBOARD',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Infosys Springboard',
    date: 'Mar 2026',
    pdfUrl: 'https://drive.google.com/file/d/19_7DCqZXV620N_Y8yszH1MltwGRTmFJU/view',
  },
  {
    id: '11',
    category: 'C++ · CISCO',
    title: 'C++ Essentials 1',
    issuer: 'Cisco Networking Academy',
    date: 'Feb 2026',
    pdfUrl: 'https://drive.google.com/file/d/10Ox9QFQYZZ1KoLH7g6eKQvLMxOUD9GxN/view',
  },
  {
    id: '12',
    category: 'C++ · ACHIEVEMENT',
    title: 'Statement of Achievement — C++ Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'Feb 2026',
    pdfUrl: 'https://drive.google.com/file/d/1pjygDyf4S-N_V1u-r6hevggQoT9QLKCy/view',
  },
  {
    id: '13',
    category: 'PYTHON · CISCO',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    date: 'Jan 2026',
    pdfUrl: 'https://drive.google.com/file/d/1LMMV50M58z7t4hjwATX2ty1m_5DB6E5y/view',
  },
  {
    id: '14',
    category: 'PYTHON · ACHIEVEMENT',
    title: 'Statement of Achievement — Python Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'Jan 2026',
    pdfUrl: 'https://drive.google.com/file/d/1mQGk9AWHFmVrzsOAIM61LdZga9a9b5ic/view',
  },
  {
    id: '15',
    category: 'PYTHON · COURSERA',
    title: 'Python for Data Science, AI & Development',
    issuer: 'Coursera',
    date: 'Jan 2026',
    pdfUrl: 'https://drive.google.com/file/d/1BCbZba4ILDjn4PJwOUy44PTZOT3zELbi/view',
  },
  {
    id: '16',
    category: 'CODING · LAB',
    title: 'NeoColab Certificate',
    issuer: 'NeoColab',
    date: '2026',
    pdfUrl: 'https://drive.google.com/file/d/1l_GVzdXlVGqVg4FzD50AcZJd9dG2RF9K/view',
  },
  {
    id: '17',
    category: 'PRODUCTIVITY',
    title: 'Effective Time Management',
    issuer: 'Tech Veda',
    date: 'Oct 2025',
    pdfUrl: 'https://drive.google.com/file/d/15ldRdIxZIqL9HXDe-YIzk1U2RTkSAE64/view',
  },
];
