import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.post('/start', authMiddleware, (req, res) => {
  const { jobRoleId } = req.body;
  
  const session = {
    id: uuidv4(),
    userId: req.userId,
    jobRoleId,
    currentRound: 0,
    currentQuestion: 0,
    status: 'in-progress',
    rounds: [
      {
        roundNumber: 1,
        type: 'technical',
        title: 'Technical Round',
        questions: [
          {
            id: uuidv4(),
            question: 'Explain the difference between let, const, and var in JavaScript. When would you use each?',
            type: 'technical',
            difficulty: 'medium'
          },
          {
            id: uuidv4(),
            question: 'What is a closure in JavaScript? Can you provide a practical example of where closures are useful?',
            type: 'technical',
            difficulty: 'hard'
          },
          {
            id: uuidv4(),
            question: 'How does async/await work in JavaScript? What are the advantages over traditional Promise chains?',
            type: 'technical',
            difficulty: 'hard'
          }
        ]
      },
      {
        roundNumber: 2,
        type: 'managerial',
        title: 'Managerial Round',
        questions: [
          {
            id: uuidv4(),
            question: 'Tell me about a challenging project you worked on. How did you overcome the obstacles?',
            type: 'behavioral',
            difficulty: 'medium'
          },
          {
            id: uuidv4(),
            question: 'Describe a situation where you had to work with a difficult team member. How did you handle it?',
            type: 'behavioral',
            difficulty: 'medium'
          }
        ]
      },
      {
        roundNumber: 3,
        type: 'hr',
        title: 'HR Round',
        questions: [
          {
            id: uuidv4(),
            question: 'Why do you want to work for our company? What interests you about this role?',
            type: 'behavioral',
            difficulty: 'easy'
          },
          {
            id: uuidv4(),
            question: 'Where do you see yourself in 5 years? What are your career goals?',
            type: 'behavioral',
            difficulty: 'easy'
          }
        ]
      }
    ]
  };

  res.json({ success: true, data: session });
});

router.post('/answer', authMiddleware, (req, res) => {
  const { sessionId, questionId, answer } = req.body;
  
  // Simulate AI feedback generation
  const wordCount = answer.split(' ').length;
  const hasExample = answer.toLowerCase().includes('example') || answer.toLowerCase().includes('for instance');
  
  let score = 60;
  const strengths = [];
  const improvements = [];
  
  if (wordCount > 50) {
    score += 15;
    strengths.push('Detailed and comprehensive answer');
  } else {
    improvements.push('Could provide more detailed explanations');
  }
  
  if (hasExample) {
    score += 10;
    strengths.push('Good use of examples to illustrate points');
  } else {
    improvements.push('Try to include concrete examples');
  }
  
  if (wordCount > 30 && wordCount < 150) {
    score += 10;
    strengths.push('Well-structured response with good length');
  }
  
  if (answer.includes('because') || answer.includes('therefore') || answer.includes('however')) {
    score += 5;
    strengths.push('Logical reasoning demonstrated');
  }
  
  const feedback = {
    score: Math.min(score, 95),
    strengths: strengths.length > 0 ? strengths : ['Clear communication'],
    improvements: improvements.length > 0 ? improvements : ['Consider adding more depth to your answers'],
    overallComment: score > 75 
      ? 'Excellent answer! You demonstrated good knowledge and communication skills.'
      : score > 60
      ? 'Good answer with room for improvement. Try to be more specific and provide examples.'
      : 'Your answer needs more depth. Focus on providing detailed explanations and concrete examples.'
  };

  res.json({ success: true, data: feedback });
});

router.get('/:id/feedback', authMiddleware, (req, res) => {
  const feedback = {
    sessionId: req.params.id,
    overallScore: 72,
    strengths: [
      'Strong technical knowledge and understanding of core concepts',
      'Good communication skills and ability to explain complex topics',
      'Confident and professional presentation'
    ],
    areasToImprove: [
      'Work on providing more specific real-world examples',
      'Practice structuring answers using the STAR method (Situation, Task, Action, Result)',
      'Improve knowledge of advanced system design patterns'
    ],
    skillGaps: [
      'System design and scalability concepts',
      'Advanced data structures and algorithms',
      'Cloud architecture patterns'
    ],
    recommendations: [
      'Practice more mock interviews to build confidence',
      'Study system design fundamentals and common patterns',
      'Work on projects that demonstrate understanding of scale and performance',
      'Review behavioral interview techniques and prepare STAR format stories'
    ]
  };

  res.json({ success: true, data: feedback });
});

export default router;
