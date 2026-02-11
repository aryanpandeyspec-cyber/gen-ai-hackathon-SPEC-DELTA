import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { generateMockResumeAnalysis } from '../services/mockData';
import multer from 'multer';

const router = Router();
const upload = multer({ dest: 'uploads/' });

router.post('/upload', authMiddleware, upload.single('resume'), (req, res) => {
  setTimeout(() => {
    res.json({ 
      success: true, 
      message: 'Resume uploaded successfully',
      fileId: `resume-${Date.now()}`
    });
  }, 1000);
});

router.post('/analyze', authMiddleware, (req, res) => {
  setTimeout(() => {
    const analysis = generateMockResumeAnalysis();
    res.json({ success: true, data: analysis });
  }, 1500);
});

router.post('/build', authMiddleware, (req, res) => {
  const { resumeData } = req.body;
  res.json({ 
    success: true, 
    data: { id: `resume-${Date.now()}`, ...resumeData }
  });
});

router.get('/templates', (req, res) => {
  const templates = [
    { id: '1', name: 'Modern Professional', thumbnail: '', category: 'modern', description: 'Clean and contemporary design' },
    { id: '2', name: 'Classic Executive', thumbnail: '', category: 'classic', description: 'Traditional professional layout' },
    { id: '3', name: 'Creative Designer', thumbnail: '', category: 'creative', description: 'Bold and eye-catching' }
  ];
  res.json({ success: true, data: templates });
});

export default router;
