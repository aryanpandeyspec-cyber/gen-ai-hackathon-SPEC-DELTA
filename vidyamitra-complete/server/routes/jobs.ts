import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

const mockJobs = [
  {
    id: uuidv4(),
    title: 'Senior Software Engineer',
    company: 'Tech Giants Inc.',
    location: 'San Francisco, CA',
    locationType: 'hybrid',
    employmentType: 'full-time',
    salaryMin: 120000,
    salaryMax: 180000,
    description: 'We are looking for a senior software engineer to join our platform team.',
    requirements: [
      '5+ years of software development experience',
      'Strong knowledge of JavaScript/TypeScript',
      'Experience with React and Node.js',
      'Understanding of system design principles'
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'AWS'],
    applicationUrl: 'https://linkedin.com/jobs/123',
    matchScore: 85
  },
  {
    id: uuidv4(),
    title: 'Full Stack Developer',
    company: 'StartupCo',
    location: 'Remote',
    locationType: 'remote',
    employmentType: 'full-time',
    salaryMin: 90000,
    salaryMax: 130000,
    description: 'Join our fast-growing startup as a full stack developer.',
    requirements: [
      '3+ years of full stack development',
      'Proficiency in modern web frameworks',
      'Experience with databases and APIs',
      'Strong problem-solving skills'
    ],
    skills: ['JavaScript', 'React', 'Python', 'PostgreSQL', 'Docker'],
    applicationUrl: 'https://linkedin.com/jobs/456',
    matchScore: 78
  },
  {
    id: uuidv4(),
    title: 'Frontend Engineer',
    company: 'DesignFirst Ltd.',
    location: 'New York, NY',
    locationType: 'onsite',
    employmentType: 'full-time',
    salaryMin: 100000,
    salaryMax: 140000,
    description: 'Build beautiful and performant user interfaces for our products.',
    requirements: [
      'Strong knowledge of React and modern CSS',
      'Experience with responsive design',
      'Understanding of web performance optimization',
      'Portfolio of previous work'
    ],
    skills: ['React', 'TypeScript', 'CSS', 'Tailwind', 'Figma'],
    applicationUrl: 'https://linkedin.com/jobs/789',
    matchScore: 72
  },
  {
    id: uuidv4(),
    title: 'Backend Developer',
    company: 'CloudSystems Corp',
    location: 'Austin, TX',
    locationType: 'hybrid',
    employmentType: 'full-time',
    salaryMin: 110000,
    salaryMax: 150000,
    description: 'Design and implement scalable backend systems.',
    requirements: [
      '4+ years of backend development',
      'Experience with microservices architecture',
      'Strong database design skills',
      'Cloud platform experience (AWS/GCP/Azure)'
    ],
    skills: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Kubernetes'],
    applicationUrl: 'https://linkedin.com/jobs/101',
    matchScore: 68
  },
  {
    id: uuidv4(),
    title: 'Junior Developer',
    company: 'LearnTech Academy',
    location: 'Boston, MA',
    locationType: 'hybrid',
    employmentType: 'full-time',
    salaryMin: 70000,
    salaryMax: 90000,
    description: 'Great opportunity for recent graduates to start their career.',
    requirements: [
      'Bachelor's degree in Computer Science or related field',
      'Knowledge of at least one programming language',
      'Willingness to learn and grow',
      'Good communication skills'
    ],
    skills: ['JavaScript', 'Python', 'Git', 'HTML', 'CSS'],
    applicationUrl: 'https://linkedin.com/jobs/202',
    matchScore: 90
  }
];

router.get('/', authMiddleware, (req, res) => {
  res.json({ success: true, data: mockJobs });
});

router.get('/:id', authMiddleware, (req, res) => {
  const job = mockJobs.find(j => j.id === req.params.id);
  if (!job) {
    return res.status(404).json({ success: false, error: 'Job not found' });
  }
  res.json({ success: true, data: job });
});

export default router;
