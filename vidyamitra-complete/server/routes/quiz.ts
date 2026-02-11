import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

const quizQuestions: Record<string, any[]> = {
  JavaScript: [
    {
      question: 'What is the output of: typeof null?',
      options: ['null', 'undefined', 'object', 'number'],
      correctAnswer: 2,
      explanation: 'typeof null returns "object" due to a historical bug in JavaScript that was never fixed for backwards compatibility.'
    },
    {
      question: 'Which method is used to add an element to the end of an array?',
      options: ['push()', 'pop()', 'shift()', 'unshift()'],
      correctAnswer: 0,
      explanation: 'push() adds one or more elements to the end of an array and returns the new length.'
    },
    {
      question: 'What does "use strict" do in JavaScript?',
      options: ['Makes code run faster', 'Enables strict mode', 'Removes all comments', 'Minifies the code'],
      correctAnswer: 1,
      explanation: '"use strict" enables strict mode which catches common coding errors and prevents certain actions.'
    },
    {
      question: 'What is a closure in JavaScript?',
      options: ['A type of loop', 'A function with access to outer scope', 'A class method', 'An async function'],
      correctAnswer: 1,
      explanation: 'A closure is a function that has access to variables in its outer (enclosing) scope, even after the outer function has returned.'
    },
    {
      question: 'Which of these is NOT a JavaScript data type?',
      options: ['undefined', 'null', 'boolean', 'float'],
      correctAnswer: 3,
      explanation: 'JavaScript has number type for all numbers (integers and decimals), not separate int/float types.'
    }
  ],
  Python: [
    {
      question: 'Which of these is a mutable data type in Python?',
      options: ['tuple', 'string', 'list', 'int'],
      correctAnswer: 2,
      explanation: 'Lists are mutable in Python, meaning they can be changed after creation. Tuples and strings are immutable.'
    },
    {
      question: 'What is the output of: print(type([]))?',
      options: ['<class "array">', '<class "list">', '<class "tuple">', '<class "dict">'],
      correctAnswer: 1,
      explanation: '[] creates an empty list in Python, and type() returns <class "list">.'
    },
    {
      question: 'Which keyword is used to create a function in Python?',
      options: ['function', 'def', 'func', 'define'],
      correctAnswer: 1,
      explanation: 'The "def" keyword is used to define functions in Python.'
    },
    {
      question: 'What does the "self" parameter represent in a Python class?',
      options: ['The class itself', 'The instance of the class', 'A static variable', 'The parent class'],
      correctAnswer: 1,
      explanation: '"self" represents the instance of the class and is used to access instance variables and methods.'
    }
  ],
  React: [
    {
      question: 'What is JSX?',
      options: ['A JavaScript framework', 'Syntax extension for JavaScript', 'A database', 'A CSS preprocessor'],
      correctAnswer: 1,
      explanation: 'JSX is a syntax extension that allows you to write HTML-like code in JavaScript.'
    },
    {
      question: 'Which hook is used for side effects in React?',
      options: ['useState', 'useEffect', 'useContext', 'useReducer'],
      correctAnswer: 1,
      explanation: 'useEffect is used to perform side effects like data fetching, subscriptions, or manually changing the DOM.'
    },
    {
      question: 'What is the Virtual DOM?',
      options: ['A database', 'A lightweight copy of the real DOM', 'A CSS framework', 'A testing library'],
      correctAnswer: 1,
      explanation: 'The Virtual DOM is a lightweight copy of the actual DOM that React uses to optimize updates.'
    }
  ],
  'Data Science': [
    {
      question: 'What is the purpose of training data in machine learning?',
      options: ['To test the model', 'To teach the model patterns', 'To validate results', 'To deploy the model'],
      correctAnswer: 1,
      explanation: 'Training data is used to teach the machine learning model to recognize patterns and make predictions.'
    },
    {
      question: 'Which of these is a supervised learning algorithm?',
      options: ['K-means clustering', 'Linear Regression', 'PCA', 'DBSCAN'],
      correctAnswer: 1,
      explanation: 'Linear Regression is a supervised learning algorithm that requires labeled training data.'
    }
  ]
};

router.post('/generate', authMiddleware, (req, res) => {
  const { topic, difficulty, numQuestions } = req.body;
  
  const availableQuestions = quizQuestions[topic] || quizQuestions.JavaScript;
  const numToSelect = Math.min(numQuestions || 5, availableQuestions.length);
  
  const selectedQuestions = availableQuestions
    .slice(0, numToSelect)
    .map((q: any) => ({
      id: uuidv4(),
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: difficulty || 'medium',
      topic
    }));

  const quiz = {
    id: uuidv4(),
    topic,
    difficulty: difficulty || 'medium',
    questions: selectedQuestions,
    totalQuestions: selectedQuestions.length
  };

  res.json({ success: true, data: quiz });
});

router.post('/submit', authMiddleware, (req, res) => {
  const { quizId, answers } = req.body;
  
  let correctCount = 0;
  const questionResults = answers.map((ans: any) => {
    const isCorrect = ans.userAnswer === ans.correctAnswer;
    if (isCorrect) correctCount++;
    
    return {
      questionId: ans.questionId,
      question: ans.question,
      options: ans.options,
      correctAnswer: ans.correctAnswer,
      userAnswer: ans.userAnswer,
      isCorrect,
      explanation: ans.explanation
    };
  });

  const result = {
    quizId,
    score: Math.round((correctCount / answers.length) * 100),
    totalQuestions: answers.length,
    correctAnswers: correctCount,
    questions: questionResults
  };

  res.json({ success: true, data: result });
});

router.get('/history', authMiddleware, (req, res) => {
  const history = [
    {
      quizId: uuidv4(),
      topic: 'JavaScript',
      difficulty: 'medium',
      score: 80,
      totalQuestions: 5,
      takenAt: new Date(Date.now() - 86400000)
    },
    {
      quizId: uuidv4(),
      topic: 'Python',
      difficulty: 'easy',
      score: 90,
      totalQuestions: 4,
      takenAt: new Date(Date.now() - 172800000)
    },
    {
      quizId: uuidv4(),
      topic: 'React',
      difficulty: 'hard',
      score: 70,
      totalQuestions: 5,
      takenAt: new Date(Date.now() - 259200000)
    }
  ];

  res.json({ success: true, data: history });
});

export default router;
