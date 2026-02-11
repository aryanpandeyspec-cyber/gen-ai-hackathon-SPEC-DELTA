import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.get('/', authMiddleware, (req, res) => {
  const progress = {
    userId: req.userId,
    totalQuizzesTaken: 8,
    averageQuizScore: 82,
    totalInterviewsTaken: 3,
    averageInterviewScore: 75,
    learningStreak: 7,
    quizHistory: [
      {
        quizId: uuidv4(),
        topic: 'JavaScript',
        difficulty: 'medium',
        score: 85,
        totalQuestions: 5,
        takenAt: new Date(Date.now() - 86400000)
      },
      {
        quizId: uuidv4(),
        topic: 'React',
        difficulty: 'hard',
        score: 75,
        totalQuestions: 5,
        takenAt: new Date(Date.now() - 172800000)
      },
      {
        quizId: uuidv4(),
        topic: 'Python',
        difficulty: 'easy',
        score: 90,
        totalQuestions: 4,
        takenAt: new Date(Date.now() - 259200000)
      }
    ],
    interviewHistory: [
      {
        sessionId: uuidv4(),
        jobRole: 'Software Engineer',
        overallScore: 78,
        completedAt: new Date(Date.now() - 432000000)
      },
      {
        sessionId: uuidv4(),
        jobRole: 'Full Stack Developer',
        overallScore: 72,
        completedAt: new Date(Date.now() - 864000000)
      }
    ]
  };

  res.json({ success: true, data: progress });
});

router.get('/stats', authMiddleware, (req, res) => {
  const stats = {
    profileCompletion: 85,
    quizzesTaken: 8,
    interviewsPracticed: 3,
    skillsAcquired: 12,
    learningHours: 24,
    weeklyActivity: [
      { day: 'Mon', quizzes: 2, hours: 3 },
      { day: 'Tue', quizzes: 1, hours: 2 },
      { day: 'Wed', quizzes: 0, hours: 1 },
      { day: 'Thu', quizzes: 2, hours: 4 },
      { day: 'Fri', quizzes: 1, hours: 2 },
      { day: 'Sat', quizzes: 0, hours: 0 },
      { day: 'Sun', quizzes: 2, hours: 3 }
    ]
  };

  res.json({ success: true, data: stats });
});

export default router;
