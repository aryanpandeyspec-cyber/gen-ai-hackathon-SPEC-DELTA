import { useState } from 'react';
import { api } from '../services/api';
import { Quiz as QuizType, QuizResult } from '@shared/types';
import { Brain, CheckCircle, XCircle } from 'lucide-react';

export default function Quiz() {
  const [step, setStep] = useState<'setup' | 'quiz' | 'results'>('setup');
  const [topic, setTopic] = useState('JavaScript');
  const [difficulty, setDifficulty] = useState('medium');
  const [numQuestions, setNumQuestions] = useState(5);
  const [quiz, setQuiz] = useState<QuizType | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);

  const topics = ['JavaScript', 'Python', 'React', 'Data Science'];
  const difficulties = ['easy', 'medium', 'hard'];

  const startQuiz = async () => {
    const response = await api.generateQuiz(topic, difficulty, numQuestions);
    if (response.success && response.data) {
      setQuiz(response.data);
      setStep('quiz');
    }
  };

  const submitQuiz = async () => {
    if (!quiz) return;
    
    const answersArray = quiz.questions.map(q => ({
      questionId: q.id,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      userAnswer: answers[q.id],
      explanation: q.explanation
    }));

    const response = await api.submitQuiz(quiz.id, answersArray);
    if (response.success && response.data) {
      setResult(response.data);
      setStep('results');
    }
  };

  if (step === 'setup') {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Test Your Knowledge</h1>
        <p className="text-gray-600 mb-8">Challenge yourself with a quiz and track your progress</p>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Topic</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="input-field"
              >
                {topics.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
              <div className="grid grid-cols-3 gap-4">
                {difficulties.map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`p-3 rounded-lg border-2 capitalize ${
                      difficulty === d
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Questions: {numQuestions}
              </label>
              <input
                type="range"
                min="3"
                max="10"
                value={numQuestions}
                onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <button onClick={startQuiz} className="btn-primary w-full">
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'quiz' && quiz) {
    return (
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{quiz.topic} Quiz</h1>
        <p className="text-gray-600 mb-8">
          Answered: {Object.keys(answers).length} / {quiz.totalQuestions}
        </p>

        <div className="space-y-6">
          {quiz.questions.map((q, index) => (
            <div key={q.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                  {index + 1}
                </div>
                <h3 className="text-lg font-medium text-gray-900 flex-1">{q.question}</h3>
              </div>

              <div className="space-y-3">
                {q.options.map((option, optIdx) => (
                  <button
                    key={optIdx}
                    onClick={() => setAnswers({ ...answers, [q.id]: optIdx })}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      answers[q.id] === optIdx
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 mt-6 -mx-6">
          <div className="max-w-3xl mx-auto flex justify-between">
            <button onClick={() => setStep('setup')} className="btn-secondary">
              Cancel
            </button>
            <button
              onClick={submitQuiz}
              disabled={Object.keys(answers).length !== quiz.totalQuestions}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'results' && result) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg p-8 text-white mb-6">
          <h1 className="text-3xl font-bold mb-4">Quiz Results</h1>
          <div className="flex items-center gap-8">
            <div>
              <div className="text-6xl font-bold">{result.score}%</div>
              <div className="text-primary-100">Your Score</div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-semibold">{result.correctAnswers}</div>
                <div className="text-sm text-primary-100">Correct</div>
              </div>
              <div>
                <div className="text-2xl font-semibold">{result.totalQuestions - result.correctAnswers}</div>
                <div className="text-sm text-primary-100">Incorrect</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {result.questions.map((q, index) => (
            <div key={q.questionId} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  q.isCorrect ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {q.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">{q.question}</h3>
                  
                  <div className="space-y-2">
                    {q.options.map((option, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg ${
                          idx === q.correctAnswer
                            ? 'bg-green-50 border border-green-200'
                            : idx === q.userAnswer && !q.isCorrect
                            ? 'bg-red-50 border border-red-200'
                            : 'bg-gray-50 border border-gray-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>
                          {idx === q.correctAnswer && (
                            <span className="text-xs font-medium text-green-700">Correct Answer</span>
                          )}
                          {idx === q.userAnswer && !q.isCorrect && (
                            <span className="text-xs font-medium text-red-700">Your Answer</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {q.explanation && (
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm text-blue-900"><strong>Explanation:</strong> {q.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => { setStep('setup'); setAnswers({}); setResult(null); }} className="btn-primary w-full mt-6">
          Take Another Quiz
        </button>
      </div>
    );
  }

  return null;
}
