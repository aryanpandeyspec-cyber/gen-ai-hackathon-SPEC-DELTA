import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { mockDomains, mockJobRoles, generateMockLearningPlan } from '../services/mockData';

const router = Router();

router.get('/domains', (req, res) => {
  res.json({ success: true, data: mockDomains });
});

router.get('/roles', (req, res) => {
  const { domain } = req.query;
  const roles = domain 
    ? mockJobRoles.filter(r => r.domain === domain)
    : mockJobRoles;
  res.json({ success: true, data: roles });
});

router.post('/eligibility', authMiddleware, (req, res) => {
  const { jobRoleId } = req.body;
  const role = mockJobRoles.find(r => r.id === jobRoleId);
  
  if (!role) {
    return res.status(404).json({ success: false, error: 'Job role not found' });
  }

  const matchedCount = Math.floor(role.requiredSkills.length * 0.4);
  const matchPercentage = Math.round((matchedCount / role.requiredSkills.length) * 100);

  const eligibility = {
    overallMatch: 50 + Math.floor(Math.random() * 35),
    skillsMatch: {
      matchPercentage,
      matchedSkills: role.requiredSkills.slice(0, matchedCount),
      missingSkills: role.requiredSkills.slice(matchedCount)
    },
    strengths: [
      'Strong foundation in core technologies',
      'Good problem-solving abilities',
      'Quick learner with proven track record'
    ],
    gaps: role.requiredSkills.slice(matchedCount).map(skill => ({
      skill,
      requiredLevel: 'intermediate',
      priority: 'high' as const
    })),
    recommendations: [
      `Focus on learning ${role.requiredSkills[matchedCount] || 'advanced topics'}`,
      'Build projects to demonstrate skills',
      'Consider relevant certifications to boost your profile'
    ]
  };

  res.json({ success: true, data: eligibility });
});

router.post('/plan', authMiddleware, (req, res) => {
  const { jobRoleId } = req.body;
  const role = mockJobRoles.find(r => r.id === jobRoleId);
  
  if (!role) {
    return res.status(404).json({ success: false, error: 'Job role not found' });
  }

  const plan = generateMockLearningPlan(role.title);
  res.json({ success: true, data: plan });
});

export default router;
