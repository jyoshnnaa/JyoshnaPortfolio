export interface Project {
  id: string;
  title: string;
  tagline: string;
  tags: string[];
  image: string;
  color: string;
  problem: string;
  why: string;
  approach: string;
  challenges: string;
  learned: string;
  solution: string;
  github?: string;
  demo?: string;
  avatarIntro: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  connections: string[];
  color: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  org: string;
  description: string;
  type: 'work' | 'education' | 'achievement' | 'founding';
  tags?: string[];
}

export const PROJECTS: Project[] = [
  {
  id: 'akshna-solutions',

  title: 'Akshna Solutions',

  tagline:
    'Building AI-powered software, automation, and digital solutions for modern businesses.',

  tags: [
    'React',
    'Next.js',
    'TypeScript',
    'Spring Boot',
    'PostgreSQL',
    'AI',
    'REST APIs',
    'Vercel'
  ],

  image: '/projects/akshnasolutions.png',

  color: '#c9a84c',

  problem:
    'Many startups and small businesses struggle to find reliable technology partners who can build scalable websites, AI-powered solutions, and business automation within an affordable budget.',

  why:
    'I founded Akshna Solutions to bridge the gap between business needs and modern technology. The goal was to help startups and growing businesses adopt digital solutions that improve efficiency, strengthen their online presence, and accelerate growth.',

  approach:
    'I lead the complete product development lifecycle—from gathering client requirements and designing system architecture to developing full-stack applications, integrating AI capabilities, deploying cloud solutions, and providing ongoing support. Every project is tailored to the client’s business objectives rather than using generic templates.',

  challenges:
    'Managing client communication, balancing academics with commercial projects, handling multiple technologies, meeting delivery deadlines, and building scalable solutions while continuously learning new tools and frameworks.',

  learned:
    'Building software for real clients taught me product thinking, software architecture, communication, leadership, requirement analysis, deployment, debugging, and the importance of delivering business value rather than just writing code.',

  solution:
    'Successfully delivered commercial web applications, AI-powered solutions, automation systems, dashboards, and business websites while helping clients digitize their operations through modern technologies.',

  demo: 'https://akshnasolutions.com',

  avatarIntro:
    'Akshna Solutions represents my journey from student to founder. It is where I transform ideas into real products, collaborate with businesses, and build technology that creates measurable impact.'
  },
  
  {
  id: 'kadari-lassi',

  title: 'Kadari Lassi',

  tagline: 'Premium Business Website for a Traditional Lassi Brand',

  tags: [
    'React',
    'Next.js',
    'Tailwind CSS',
    'TypeScript'
  ],

  image: '/projects/kadarilassi.png',

  color: '#f59e0b',

  problem:
    'The business lacked a modern online presence to showcase its products, attract customers, and improve brand visibility.',

  why:
    'I wanted to help a growing local business establish a strong digital identity through a fast, visually appealing, and responsive website.',

  approach:
    'Designed and developed a responsive website focused on branding, product presentation, mobile-first design, and performance optimization.',

  challenges:
    'Creating a premium visual experience while keeping the website lightweight and ensuring responsiveness across all devices.',

  learned:
    'Client projects strengthened my communication, UI/UX thinking, requirement gathering, and deployment skills.',

  solution:
    'Delivered a professional business website that effectively represents the brand and provides customers with an engaging browsing experience.',

  demo: 'https://kadarilassi.in',

  avatarIntro:
    'Helping local businesses establish their online presence is one of the most rewarding parts of my development journey.'
  },

  {
  id: 'smart-jal',
  title: 'Smart Jal',
  tagline: 'Water Can & Tanker Delivery Platform for Smart Water Distribution',
  tags: ['Java', 'Firebase', 'PostgreSQL', 'Android'],
  image: '/projects/smartjaldelivery.png',
  color: '#00d4aa',

  problem:
    'Ordering drinking water was largely manual, with customers relying on phone calls and vendors struggling to manage deliveries efficiently.',

  why:
    'I wanted to digitize the complete ordering process while providing customers with real-time order tracking and vendors with an easy-to-manage delivery system.',

  approach:
    'Designed and developed a full-stack application with separate customer and vendor modules, secure authentication, real-time order management, and PostgreSQL/Firebase integration.',

  challenges:
    'Synchronizing real-time order updates between customers and vendors while ensuring reliable database consistency and secure authentication.',

  learned:
    'Learned practical backend development, authentication, cloud database integration, and designing scalable workflows for real-world applications.',

  solution:
    'Delivered a production-ready water delivery platform supporting online ordering, live order tracking, role-based access, and efficient delivery management.',

  avatarIntro:
    'This project taught me how software can simplify everyday services that thousands of people depend on.'
  },

  {
  id: 'customer-churn-prediction-ai',
  title: 'AI Customer Churn Prediction',
  tagline: 'Predicting customer retention using Machine Learning and GenAI',
  tags: ['Python', 'Machine Learning', 'LLMs', 'Pandas', 'Scikit-learn'],
  image: '/projects/churn.png',
  color: '#ff6b8a',

  problem:
    'Businesses often lose valuable customers because they cannot identify users likely to churn before it is too late.',

  why:
    'I wanted to build an intelligent system that predicts customer churn and provides actionable recommendations to improve customer retention.',

  approach:
    'Performed data preprocessing, feature engineering, model training, evaluation, and integrated GenAI-powered recommendations to explain retention strategies.',

  challenges:
    'Selecting meaningful features, improving prediction accuracy, and generating understandable recommendations for business users.',

  learned:
    'Strengthened my knowledge of ML pipelines, feature engineering, classification models, explainable AI, and business-oriented machine learning.',

  solution:
    'Developed an end-to-end churn prediction platform capable of identifying high-risk customers and recommending personalized retention actions.',

  avatarIntro:
    'Artificial Intelligence becomes valuable only when it helps businesses make better decisions.'
  },

  {
  id: 'medibot-ai',
  title: 'MediBot AI',
  tagline: 'AI Receptionist & Appointment Management Assistant',
  tags: ['Python', 'Speech Recognition', 'NLP', 'AI', 'Cloud'],
  image: '/projects/medibot.png',
  color: '#c9a84c',

  problem:
    'Healthcare providers often spend significant time handling appointment calls, repetitive patient queries, and manual scheduling.',

  why:
    'I wanted to create an AI-powered receptionist capable of automating patient communication while improving accessibility.',

  approach:
    'Built an intelligent receptionist using speech recognition, NLP, cloud deployment, and backend scheduling logic for appointment management.',

  challenges:
    'Handling speech recognition accuracy, natural language understanding, and reliable appointment scheduling across different user inputs.',

  learned:
    'Learned conversational AI design, speech processing, backend integration, and deploying AI solutions for practical healthcare scenarios.',

  solution:
    'Created an AI receptionist capable of answering queries, understanding voice input, and managing appointments automatically.',

  avatarIntro:
    'Healthcare should spend more time treating patients than answering repetitive phone calls.'
  },

  {
  id: 'book-collection',

  title: 'Award-Winning Book Collection App',

  tagline: 'Hackathon-winning cloud-based book management platform',

  tags: ['Java', 'Firebase', 'PostgreSQL', 'Hackathon'],

  image: '/projects/bookcollection.png',

  color: '#7c94b6',

  problem:
    'Built during a hackathon to address the challenge of organizing and managing personal book collections through a secure cloud-based platform.',

  why:
    'Our goal was to design and develop a practical solution within the limited hackathon timeframe while focusing on usability and scalability.',

  approach:
    'Developed a Java-based application with secure authentication, Firebase integration, PostgreSQL database support, and intuitive book management features.',

  challenges:
    'Delivering a complete, functional product within strict time constraints while coordinating development and ensuring reliable cloud integration.',

  learned:
    'Strengthened my skills in rapid prototyping, teamwork, backend development, authentication, database design, and presenting a technical solution under pressure.',

  solution:
    'Successfully built a working prototype that impressed the judges and won the hackathon by providing an efficient cloud-based book collection management system.',

  avatarIntro:
    'Winning this hackathon reinforced my ability to build impactful software under tight deadlines.'
  },


];

export const TIMELINE: TimelineItem[] = [

  {
    year: '2023',
    title: 'Started B.Tech in Computer Science Engineering',
    org: 'Chaitanya Deemed to be University, Hyderabad',
    description:
      'Began my Computer Science journey with a passion for software development, AI, and solving real-world problems through technology.',
    type: 'education',
    tags: ['Computer Science', 'Programming', 'Software Engineering'],
  },

  {
    year: '2023',
    title: 'IBM Python Certification',
    org: 'IBM SkillsBuild',
    description:
      'Successfully completed IBM Python certification, building a strong foundation in programming, problem solving, and application development.',
    type: 'achievement',
    tags: ['Python', 'IBM', 'Programming'],
  },

  {
    year: '2024',
    title: 'IBM Java Certification',
    org: 'IBM SkillsBuild',
    description:
      'Completed IBM Java certification, strengthening object-oriented programming, Java development, and software engineering fundamentals.',
    type: 'achievement',
    tags: ['Java', 'IBM', 'OOP'],
  },

  {
    year: '2024',
    title: 'Hackathon Finalist – 3rd Prize',
    org: 'IBM Collaboration Hackathon',
    description:
      'Participated in my first hackathon and secured 3rd place by collaborating with a multidisciplinary team to develop an innovative technology solution.',
    type: 'achievement',
    tags: ['Hackathon', 'IBM', 'Innovation', 'Teamwork'],
  },

  {
    year: '2025',
    title: 'IBM Predictive Analytics Certification',
    org: 'IBM SkillsBuild',
    description:
      'Completed IBM Predictive Analytics certification, gaining practical knowledge in data analytics, predictive modeling, and business intelligence.',
    type: 'achievement',
    tags: ['Predictive Analytics', 'IBM', 'Data Analytics'],
  },

  {
    year: '2025',
    title: 'Deloitte Data Analytics Virtual Internship',
    org: 'Forage',
    description:
      'Successfully completed Deloitte\'s Data Analytics Virtual Internship, working on business datasets, dashboards, data interpretation, and analytical problem-solving.',
    type: 'work',
    tags: ['Deloitte', 'Forage', 'Data Analytics', 'Business Intelligence'],
  },

  {
    year: '2026',
    title: 'AI Engineer Intern',
    org: 'Worksthal',
    description:
      'Worked as an AI Engineer Intern, designing and developing end-to-end AI automations, intelligent workflows, chatbot solutions, and business process automation using modern AI technologies.',
    type: 'work',
    tags: ['AI', 'Automation', 'LLMs', 'Python', 'Workflows'],
  },

  {
    year: '2026',
    title: 'Founded Akshna Solutions',
    org: 'Founder & CEO',
    description:
      'Founded Akshna Solutions, delivering AI-powered software solutions to businesses worldwide. Built modern websites, mobile applications, AI receptionists for phone calls, AI-powered WhatsApp and Instagram chatbots, appointment booking systems, and intelligent customer support solutions that help businesses automate operations and acquire more customers.',
    type: 'founding',
    tags: [
      'Entrepreneurship',
      'AI',
      'Web Development',
      'Mobile Apps',
      'Automation'
    ],
  },

  {
    year: '2027',
    title: 'B.Tech Graduation (Expected)',
    org: 'Chaitanya Deemed to be University, Hyderabad',
    description:
      'Expected to graduate with a Bachelor\'s degree in Computer Science Engineering while continuing to build impactful AI products and scalable software solutions.',
    type: 'education',
    tags: ['B.Tech', 'Computer Science'],
  },


];

export const SKILLS = {
  nodes: [
    { id: 'software-engineering', label: 'Software Engineering', category: 'core', level: 5, x: 50, y: 50, color: '#c9a84c' },

    { id: 'frontend', label: 'Frontend', category: 'web', level: 5, x: 18, y: 28, color: '#00d4aa' },
    { id: 'backend', label: 'Backend', category: 'web', level: 5, x: 82, y: 28, color: '#00d4aa' },

    { id: 'system-design', label: 'System Design', category: 'architecture', level: 4, x: 70, y: 12, color: '#f59e0b' },

    { id: 'ai', label: 'Generative AI', category: 'intelligence', level: 4, x: 30, y: 70, color: '#ff6b8a' },
    { id: 'ml', label: 'Machine Learning', category: 'intelligence', level: 4, x: 55, y: 76, color: '#ff6b8a' },
    { id: 'nlp', label: 'NLP', category: 'intelligence', level: 4, x: 40, y: 88, color: '#ff6b8a' },

    { id: 'data-analytics', label: 'Data Analytics', category: 'analytics', level: 4, x: 82, y: 62, color: '#e8c875' },

    { id: 'databases', label: 'Databases', category: 'infrastructure', level: 5, x: 85, y: 82, color: '#7c94b6' },

    { id: 'cloud', label: 'Cloud', category: 'infrastructure', level: 4, x: 15, y: 65, color: '#7c94b6' },

    { id: 'automation', label: 'Automation', category: 'specialty', level: 5, x: 18, y: 84, color: '#a78bfa' },

    { id: 'leadership', label: 'Leadership', category: 'soft', level: 5, x: 30, y: 14, color: '#22c55e' },

    { id: 'entrepreneurship', label: 'Entrepreneurship', category: 'soft', level: 5, x: 52, y: 15, color: '#fbbf24' },

    { id: 'problem-solving', label: 'Problem Solving', category: 'soft', level: 5, x: 70, y: 92, color: '#38bdf8' }
  ],

  edges: [
  ['software-engineering', 'frontend'],
  ['software-engineering', 'backend'],
  ['software-engineering', 'system-design'],
  ['software-engineering', 'ai'],
  ['software-engineering', 'ml'],

  ['frontend', 'backend'],

  ['backend', 'databases'],
  ['backend', 'cloud'],
  ['backend', 'automation'],

  ['system-design', 'backend'],
  ['system-design', 'cloud'],

  ['ai', 'ml'],
  ['ai', 'nlp'],
  ['ai', 'backend'],

  ['ml', 'data-analytics'],
  ['ml', 'databases'],

  ['automation', 'cloud'],
  ['automation', 'ai'],

  ['data-analytics', 'databases'],

  ['leadership', 'entrepreneurship'],
  ['leadership', 'software-engineering'],

  ['entrepreneurship', 'software-engineering'],
  ['problem-solving', 'software-engineering'],
  ['problem-solving', 'backend']
],

  techStack: {
  "Programming Languages": [
    "Python",
    "Java",
    "C++",
    "JavaScript",
    "TypeScript",
    "SQL"
  ],

  "Frontend": [
    "React",
    "Next.js",
    "Angular",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Framer Motion"
  ],

  "Backend": [
    "Spring Boot",
    "Node.js",
    "Express.js",
    "FastAPI",
    "REST APIs"
  ],

  "AI / Machine Learning": [
    "OpenAI API",
    "LLMs",
    "LangChain",
    "Machine Learning",
    "NLP",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Matplotlib",
    "Seaborn"
  ],

  "Databases": [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Firebase"
  ],

  "Cloud & DevOps": [
    "AWS",
    "Vercel",
    "Linux",
    "Git",
    "GitHub"
  ],

  "Data Analytics": [
    "Power BI",
    "Tableau",
    "Excel",
    "Jupyter Notebook"
  ],

  "Automation": [
    "n8n",
    "Selenium",
    "Puppeteer"
  ],

  "Software Engineering": [
    "System Design",
    "Agile",
    "OOP",
    "Data Structures",
    "Algorithms",
    "Problem Solving",
    "Leadership",
    "Team Collaboration"
  ]
  },
};

export const INTRO_SCRIPT = [
  { text: 'Hi...', delay: 0, pause: 900 },
  { text: "I'm Jyoshna.", delay: 900, pause: 900 },
  { text: 'Welcome.', delay: 1800, pause: 800 },
  { text: 'Before we begin...', delay: 2600, pause: 1000 },
  { text: 'Have you heard this quote?', delay: 3600, pause: 1200 },
  { text: '"A jack of all trades is a master of none,\nbut oftentimes better than a master of one."', delay: 4800, pause: 3000 },
  { text: 'That quote defines the way I learn.', delay: 7800, pause: 1000 },
  { text: "Let me show you why.", delay: 8800, pause: 1200 },
];

export const CONTACT_SCRIPT = [
  { text: 'Thank you for taking the time to explore my journey.', delay: 0, pause: 2000 },
  { text: "I'm always excited to build meaningful technology with passionate people.", delay: 2000, pause: 2200 },
  { text: "I hope we'll build something together.", delay: 4200, pause: 1500 },
];

export const AI_RESPONSES: Record<string, string> = {
  default: "Great question! I'd be happy to tell you more about my work. You can ask me about specific projects, my skills, my experience at Akshna Solutions, or why I'd be a great fit for your team.",
  project: "My most impactful project is the Akshna Solutions Platform — a full-stack B2B system I built and currently operate as Founder. It's a real, production system serving real clients. I also built an AI-powered analytics dashboard that combines ML with great UX, and a business automation suite that saves clients 160+ hours monthly.",
  hire: "You should hire me because I don't think in silos. Most engineers specialize in one thing. I've deliberately built expertise across AI, full-stack development, data analytics, and automation — because the best solutions combine all of these. I'm also a founder, which means I think about software in terms of business value, not just technical correctness. I ship things that work, and I take ownership seriously.",
  akshna: "Akshna Solutions is a software company I founded to bring high-quality digital solutions to small and medium businesses in Hyderabad. We've delivered 20+ projects including web platforms, automation systems, and AI integrations. I handle everything from client acquisition to architecture to deployment. It's taught me more about engineering and product thinking than any textbook.",
  tech: "My primary stack is TypeScript/Next.js on the frontend, Python/FastAPI or Node.js on the backend, PostgreSQL/Supabase for data, and AWS/Vercel for deployment. On the AI side, I work with OpenAI APIs, LangChain, and scikit-learn. I'm also strong in automation with n8n and Selenium. I choose technologies based on what the problem actually needs, not what's trending.",
  education: "I'm pursuing B.Tech in Computer Science Engineering at Chaitanya Deemed to be University, Hyderabad, graduating in 2027. But honestly, most of what I know I've built by building things — real projects with real users. Academic rigor taught me how to think. Building taught me how to ship.",
  contact: "I'm currently open to internships, part-time contracts, and interesting full-time roles where I can work on hard problems. The best way to reach me is email at jyoshna@akshnasolutions.com, or connect with me on LinkedIn. I respond fast.",
};
