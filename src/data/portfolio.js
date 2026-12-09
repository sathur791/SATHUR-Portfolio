/**
 * Centralized portfolio configuration.
 * Edit personal details, social links, section copy, and timeline entries here.
 */
export const portfolioConfig = {
  personal: {
    name: 'Sathur Mugan K',
    shortName: 'Sathur Mugan',
    monogram: 'SMK',
    role: 'Aspiring Data Analyst | AI/ML Student',
    education:
      'B.E. Computer Science and Engineering – Artificial Intelligence and Machine Learning',
    college: 'Sri Eshwar College of Engineering',
    currentFocus:
      'Data Analytics, Python, SQL, Excel, Power BI, and AI-powered applications',
    location: 'Tamil Nadu, India',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    availability: 'Open to Data Analyst Internship Opportunities',
    heading: 'Turning Data Into Meaningful Insights.',
    description:
      "I'm Sathur Mugan, an AI/ML engineering student passionate about data analytics, problem-solving, and building practical applications that make information useful.",
    primaryCta: {
      label: 'Explore My Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get In Touch',
      href: '#contact',
    },
    highlights: ['Python', 'SQL', 'Excel', 'Power BI', 'React'],
  },

  about: {
    label: '01 — ABOUT',
    heading: 'A little about me.',
    paragraphs: [
      "I'm a computer science student specializing in Artificial Intelligence and Machine Learning. I enjoy working with data, understanding patterns, and turning technical ideas into useful solutions.",
      "I'm currently developing my skills in data analytics, database management, visualization, and AI-powered applications. My goal is to contribute to real-world projects and grow as a Data Analyst.",
    ],
    cards: [
      {
        id: 'education',
        title: 'Education',
        icon: 'GraduationCap',
        primary:
          'B.E. Computer Science and Engineering – Artificial Intelligence and Machine Learning',
        secondary: 'Sri Eshwar College of Engineering · Tamil Nadu, India',
      },
      {
        id: 'learning',
        title: 'Current Learning',
        icon: 'BookOpen',
        primary:
          'Data Analytics, Python, SQL, Excel, Power BI, and AI-powered applications',
        secondary: 'Building structured analytical and visualization workflows',
      },
      {
        id: 'goal',
        title: 'Career Goal',
        icon: 'Target',
        primary: 'Aspiring Data Analyst',
        secondary:
          'Contribute to real-world projects, uncover actionable insights, and grow in data-driven engineering teams',
      },
    ],
  },

  journey: {
    label: '04 — JOURNEY',
    heading: 'My learning journey.',
    subtitle:
      'A chronological overview of my academic progression and technical focus.',
    items: [
      {
        id: 'cs-foundations',
        period: 'Early Foundation',
        title: 'Started learning programming and computer science',
        description:
          'Built core problem-solving skills through C and Python while beginning my B.E. in Computer Science and Engineering (AI & ML) at Sri Eshwar College of Engineering.',
        tags: ['C', 'Python', 'CS Fundamentals'],
      },
      {
        id: 'data-foundations',
        period: 'Core Analytics',
        title: 'Developed foundations in Excel and SQL',
        description:
          'Focused on structured data querying, relational database concepts, spreadsheet analysis, data cleaning, and clear visual reporting.',
        tags: ['Excel', 'SQL', 'Data Cleaning'],
      },
      {
        id: 'ai-applications',
        period: 'Applied Building',
        title: 'Started building AI-powered applications',
        description:
          'Combined Python, React, and machine learning concepts to prototype practical software tools such as SpeakSense, Project Sentinel, and SmartWasteGrid.',
        tags: ['React', 'Python', 'AI / ML'],
      },
      {
        id: 'current-focus',
        period: 'Present Focus',
        title: 'Currently focusing on Data Analytics and internship preparation',
        description:
          'Deepening proficiency in Power BI, Python data analysis, and end-to-end analytical projects while actively preparing for Data Analyst internship opportunities.',
        tags: ['Power BI', 'Data Visualization', 'Internships'],
      },
    ],
  },

  contact: {
    label: '05 — CONTACT',
    heading: "Let's build something meaningful.",
    description:
      "I'm open to internships, collaborative projects, and opportunities to learn and contribute.",
    // Replace these placeholder contact links with your actual details
    email: 'sathurmugan.placeholder@example.com',
    linkedin: 'https://linkedin.com/in/your-linkedin-username',
    github: 'https://github.com/your-github-username',
    // Leave empty when no backend/Formspree endpoint is configured
    formEndpoint: '',
  },

  footer: {
    tagline: 'Designed and built with React.',
  },
};
