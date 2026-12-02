import type { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    fullName: 'Sandhya',
    brandTitle: 'Sandhya',
    roleKicker: 'Computer Science Student · Aspiring Software Developer',
    headline: 'Building practical software with clarity, structure, and modern web engineering.',
    heroBio:
      'I am a Computer Science student passionate about technology, clean programming, and designing practical solutions for real-world workflows. I focus on turning core algorithmic thinking into reliable, user-centered applications.',
    focusArea: 'Full-Stack & Problem Solving',
  },
  about: {
    introduction:
      'As an undergraduate Computer Science student, I spend my time exploring how thoughtful software architecture can simplify complex everyday tasks. From structured backend data models to responsive interfaces, I enjoy owning the full lifecycle of an application—writing readable code, debugging edge cases, and iterating based on real user needs.',
    careerObjective:
      'Seeking a software engineering internship or entry-level developer role where I can apply my foundations in Python, C, JavaScript, and SQL to build scalable products, learn from experienced engineering teams, and contribute meaningfully from day one.',
    pillars: [
      {
        id: 'pillar-1',
        title: '01. Structured Problem Solving',
        description:
          'Applying data structures, modular design, and algorithmic efficiency learned through C and Python coursework to real application bottlenecks.',
      },
      {
        id: 'pillar-2',
        title: '02. Practical Web Engineering',
        description:
          'Crafting accessible, responsive user interfaces with semantic HTML, modern CSS, and clean JavaScript that remain fast across devices.',
      },
      {
        id: 'pillar-3',
        title: '03. Data & Version Discipline',
        description:
          'Designing normalized relational schemas in SQL and maintaining clear, collaborative commit histories with Git.',
      },
    ],
  },
  education: {
    college: 'Institute of Engineering & Technology',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science & Engineering',
    academicYear: '3rd Year (Semester V)',
    graduationYear: '2027',
    gpa: '8.7 / 10.0',
    coursework: 'Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Software Engineering',
  },
  skills: [
    {
      id: 'skill-python',
      name: 'Python',
      category: 'Languages',
      proficiency: 88,
      levelLabel: 'Proficient',
    },
    {
      id: 'skill-c',
      name: 'C',
      category: 'Languages',
      proficiency: 82,
      levelLabel: 'Proficient',
    },
    {
      id: 'skill-js',
      name: 'JavaScript',
      category: 'Languages',
      proficiency: 84,
      levelLabel: 'Proficient',
    },
    {
      id: 'skill-html',
      name: 'HTML',
      category: 'Web & Frontend',
      proficiency: 92,
      levelLabel: 'Advanced',
    },
    {
      id: 'skill-css',
      name: 'CSS',
      category: 'Web & Frontend',
      proficiency: 88,
      levelLabel: 'Proficient',
    },
    {
      id: 'skill-sql',
      name: 'SQL',
      category: 'Data & Tools',
      proficiency: 80,
      levelLabel: 'Proficient',
    },
    {
      id: 'skill-git',
      name: 'Git',
      category: 'Data & Tools',
      proficiency: 85,
      levelLabel: 'Proficient',
    },
  ],
  projects: [
    {
      id: 'project-resolveai',
      name: 'ResolveAI',
      subtitle: 'Intelligent Customer Query Management System',
      description:
        'An intelligent customer query management platform engineered to categorize incoming support requests, prioritize urgent tickets, and streamline resolution workflows for support teams.',
      githubUrl: 'https://github.com/sandhya3806-lgtm/ResolveAI',
      liveUrl: '',
      technologies: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL', 'Git'],
      role: 'Lead Student Developer',
      timeline: '2026',
      highlights: [
        'Designed automated query triage and structured ticket categorization to reduce manual sorting.',
        'Built an intuitive dashboard interface for tracking open, in-progress, and resolved customer inquiries.',
        'Implemented relational database persistence in SQL for reliable ticket history and status auditing.',
      ],
    },
    {
      id: 'project-studenthub',
      name: 'StudentHub',
      subtitle: 'Student Academic Management System',
      description:
        'A centralized academic management application designed for students and faculty to organize course schedules, track attendance, manage assignment deadlines, and monitor semester performance.',
      githubUrl: 'https://github.com/sandhya3806-lgtm',
      liveUrl: '',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL'],
      role: 'Full-Stack Developer',
      timeline: '2025',
      highlights: [
        'Structured clean relational tables for courses, student profiles, attendance records, and grade summaries.',
        'Created responsive academic overview views tailored for both desktop study workflows and mobile checks.',
        'Focused on accessible form validation and clear visual hierarchy for deadline tracking.',
      ],
    },
  ],
  resume: {
    summary:
      'Computer Science undergraduate with hands-on project experience building ResolveAI and StudentHub. Proficient in Python, C, JavaScript, HTML, CSS, SQL, and Git, seeking software engineering internship and placement opportunities.',
    uploadedFileName: null,
    uploadedFileSize: null,
    uploadedDataUrl: null,
    lastUpdated: 'December 2026',
  },
  contact: {
    email: 'sandhya3806@gmail.com',
    github: 'https://github.com/sandhya3806-lgtm',
    linkedin: 'https://www.linkedin.com/in/sandhya-dev',
    location: 'India · Open to Remote & On-Site Internships',
  },
};
