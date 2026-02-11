import { v4 as uuidv4 } from 'uuid';

export const mockDomains = [
  {
    id: '1',
    name: 'Information Technology',
    description: 'Software development, data science, DevOps, cloud computing, and IT infrastructure',
    icon: '💻'
  },
  {
    id: '2',
    name: 'Finance & Banking',
    description: 'Financial analysis, investment banking, risk management, and fintech',
    icon: '💰'
  },
  {
    id: '3',
    name: 'Sales & Marketing',
    description: 'Digital marketing, sales strategy, customer relations, and business development',
    icon: '📈'
  },
  {
    id: '4',
    name: 'Healthcare',
    description: 'Medical services, healthcare IT, clinical research, and patient care',
    icon: '🏥'
  },
  {
    id: '5',
    name: 'Education',
    description: 'Teaching, instructional design, e-learning, and educational technology',
    icon: '📚'
  },
  {
    id: '6',
    name: 'Government & Public Sector',
    description: 'Public administration, policy making, civil services, and community development',
    icon: '🏛️'
  }
];

export const mockJobRoles = [
  {
    id: '1',
    title: 'Software Engineer',
    domain: 'Information Technology',
    description: 'Design, develop, and maintain software applications using modern technologies',
    requiredSkills: ['JavaScript', 'Python', 'Git', 'Problem Solving', 'APIs'],
    experience: 'entry',
    salaryRange: { min: 80000, max: 120000, currency: 'USD' }
  },
  {
    id: '2',
    title: 'Data Scientist',
    domain: 'Information Technology',
    description: 'Analyze complex data sets and build machine learning models to drive insights',
    requiredSkills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Data Visualization'],
    experience: 'mid',
    salaryRange: { min: 100000, max: 150000, currency: 'USD' }
  },
  {
    id: '3',
    title: 'DevOps Engineer',
    domain: 'Information Technology',
    description: 'Manage CI/CD pipelines, cloud infrastructure, and deployment automation',
    requiredSkills: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'Python'],
    experience: 'mid',
    salaryRange: { min: 95000, max: 140000, currency: 'USD' }
  },
  {
    id: '4',
    title: 'Product Manager',
    domain: 'Information Technology',
    description: 'Define product strategy, roadmap, and work with cross-functional teams',
    requiredSkills: ['Product Strategy', 'Agile', 'Communication', 'Analytics', 'Leadership'],
    experience: 'senior',
    salaryRange: { min: 110000, max: 170000, currency: 'USD' }
  },
  {
    id: '5',
    title: 'Full Stack Developer',
    domain: 'Information Technology',
    description: 'Build end-to-end web applications with both frontend and backend technologies',
    requiredSkills: ['React', 'Node.js', 'Database Design', 'RESTful APIs', 'TypeScript'],
    experience: 'mid',
    salaryRange: { min: 90000, max: 135000, currency: 'USD' }
  },
  {
    id: '6',
    title: 'UX Designer',
    domain: 'Information Technology',
    description: 'Design user-centered interfaces and experiences for digital products',
    requiredSkills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'HTML/CSS'],
    experience: 'mid',
    salaryRange: { min: 85000, max: 125000, currency: 'USD' }
  }
];

export const generateMockResumeAnalysis = () => {
  const score = 70 + Math.floor(Math.random() * 25);
  
  return {
    overallScore: score,
    identifiedSkills: [
      { skill: 'JavaScript', category: 'technical', proficiencyLevel: 'intermediate', relevance: 90 },
      { skill: 'React', category: 'framework', proficiencyLevel: 'intermediate', relevance: 85 },
      { skill: 'Node.js', category: 'technical', proficiencyLevel: 'beginner', relevance: 80 },
      { skill: 'Problem Solving', category: 'soft', proficiencyLevel: 'advanced', relevance: 95 },
      { skill: 'Communication', category: 'soft', proficiencyLevel: 'intermediate', relevance: 88 },
      { skill: 'Git', category: 'tool', proficiencyLevel: 'intermediate', relevance: 75 }
    ],
    strengths: [
      'Strong technical foundation in web development technologies',
      'Good problem-solving abilities demonstrated through project work',
      'Experience with modern frameworks and tools',
      'Active GitHub profile with consistent contributions',
      'Clear and concise communication in project descriptions'
    ],
    recommendations: [
      {
        type: 'skill',
        priority: 'high',
        title: 'Learn TypeScript',
        description: 'TypeScript is increasingly demanded by employers and will strengthen your JavaScript skills significantly. It adds type safety and improves code quality.'
      },
      {
        type: 'certification',
        priority: 'medium',
        title: 'Get AWS Certified',
        description: 'Cloud certifications (AWS/Azure/GCP) significantly boost your profile in the current job market. Start with AWS Certified Cloud Practitioner.'
      },
      {
        type: 'experience',
        priority: 'high',
        title: 'Build More Full-Stack Projects',
        description: 'Create 2-3 complete full-stack applications that demonstrate your ability to handle both frontend and backend development.'
      },
      {
        type: 'skill',
        priority: 'medium',
        title: 'Improve System Design Knowledge',
        description: 'Understanding system design principles will help you in interviews for mid-level and senior positions.'
      }
    ]
  };
};

export const generateMockLearningPlan = (jobRole: string) => {
  return {
    id: uuidv4(),
    title: `${jobRole} Learning Journey`,
    duration: 4,
    weeks: [
      {
        weekNumber: 1,
        title: 'Foundations & Fundamentals',
        objectives: [
          'Understand core concepts and terminology',
          'Set up development environment',
          'Complete introductory tutorials'
        ],
        tasks: [
          { 
            id: uuidv4(), 
            title: 'Complete introduction course', 
            description: 'Watch comprehensive video series on fundamentals', 
            type: 'video', 
            duration: 180, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Setup development environment', 
            description: 'Install necessary tools and configure workspace', 
            type: 'practice', 
            duration: 60, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Read documentation', 
            description: 'Go through official documentation and best practices', 
            type: 'reading', 
            duration: 120, 
            completed: false 
          }
        ],
        resources: [
          { 
            title: 'Complete Beginner Tutorial', 
            type: 'video', 
            url: 'https://youtube.com/watch?v=example', 
            provider: 'YouTube', 
            free: true, 
            duration: 180,
            thumbnail: ''
          },
          { 
            title: 'Official Documentation', 
            type: 'article', 
            url: 'https://docs.example.com', 
            provider: 'Official Docs', 
            free: true 
          }
        ]
      },
      {
        weekNumber: 2,
        title: 'Core Skills & Practice',
        objectives: [
          'Build first project from scratch',
          'Practice daily coding exercises',
          'Learn key patterns and practices'
        ],
        tasks: [
          { 
            id: uuidv4(), 
            title: 'Build a simple project', 
            description: 'Create a basic application applying learned concepts', 
            type: 'project', 
            duration: 300, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Daily coding challenges', 
            description: 'Solve 3-5 problems per day on coding platforms', 
            type: 'practice', 
            duration: 45, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Code review practice', 
            description: 'Review open source code and learn from others', 
            type: 'reading', 
            duration: 60, 
            completed: false 
          }
        ],
        resources: [
          { 
            title: 'Project-Based Learning Course', 
            type: 'course', 
            url: 'https://udemy.com/course/example', 
            provider: 'Udemy', 
            free: false,
            duration: 480
          },
          { 
            title: 'Coding Practice Platform', 
            type: 'course', 
            url: 'https://leetcode.com', 
            provider: 'LeetCode', 
            free: true 
          }
        ]
      },
      {
        weekNumber: 3,
        title: 'Advanced Topics & Best Practices',
        objectives: [
          'Learn advanced patterns and techniques',
          'Understand architecture and design',
          'Study real-world implementations'
        ],
        tasks: [
          { 
            id: uuidv4(), 
            title: 'Study design patterns', 
            description: 'Learn common design patterns and when to use them', 
            type: 'reading', 
            duration: 180, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Advanced tutorials', 
            description: 'Complete advanced topic tutorials', 
            type: 'video', 
            duration: 240, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Refactor previous project', 
            description: 'Apply new patterns to improve earlier work', 
            type: 'project', 
            duration: 180, 
            completed: false 
          }
        ],
        resources: [
          { 
            title: 'Advanced Concepts Course', 
            type: 'course', 
            url: 'https://pluralsight.com/course/example', 
            provider: 'Pluralsight', 
            free: false,
            duration: 360
          },
          { 
            title: 'Design Patterns Guide', 
            type: 'article', 
            url: 'https://refactoring.guru/design-patterns', 
            provider: 'Refactoring Guru', 
            free: true 
          }
        ]
      },
      {
        weekNumber: 4,
        title: 'Portfolio Project & Job Prep',
        objectives: [
          'Build comprehensive portfolio project',
          'Deploy to production',
          'Prepare for job interviews'
        ],
        tasks: [
          { 
            id: uuidv4(), 
            title: 'Complete portfolio project', 
            description: 'Build full-featured application showcasing all skills', 
            type: 'project', 
            duration: 600, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Deploy to production', 
            description: 'Deploy application using cloud services', 
            type: 'practice', 
            duration: 90, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Prepare resume and portfolio', 
            description: 'Update resume and create portfolio website', 
            type: 'practice', 
            duration: 120, 
            completed: false 
          },
          { 
            id: uuidv4(), 
            title: 'Mock interviews', 
            description: 'Practice technical interviews', 
            type: 'practice', 
            duration: 180, 
            completed: false 
          }
        ],
        resources: [
          { 
            title: 'Deployment Guide', 
            type: 'article', 
            url: 'https://vercel.com/docs', 
            provider: 'Vercel Docs', 
            free: true 
          },
          { 
            title: 'Interview Preparation', 
            type: 'course', 
            url: 'https://interviewing.io', 
            provider: 'Interviewing.io', 
            free: false 
          }
        ]
      }
    ]
  };
};
