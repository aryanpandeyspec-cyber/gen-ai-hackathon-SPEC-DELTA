import { useState } from 'react';
import { api } from '../services/api';
import { InterviewSession, InterviewFeedback } from '@shared/types';
import { MessageSquare, Send } from 'lucide-react';

export default function Interview() {
  const [step, setStep] = useState<'start' | 'interview' | 'feedback'>('start');
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [currentRoundIdx, setCurrentRoundIdx] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);

  const startInterview = async () => {
    const response = await api.startInterview('1');
    if (response.success && response.data) {
      setSession(response.data);
      setStep('interview');
    }
  };

  const submitAnswer = async () => {
    if (!session || !answer.trim()) return;

    const currentRound = session.rounds[currentRoundIdx];
    const currentQuestion = currentRound.questions[currentQuestionIdx];

    await api.submitAnswer(session.id, currentQuestion.id, answer);
    
    setAnswer('');
    
    if (currentQuestionIdx < currentRound.questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else if (currentRoundIdx < session.rounds.length - 1) {
      setCurrentRoundIdx(currentRoundIdx + 1);
      setCurrentQuestionIdx(0);
    } else {
      const feedbackRes = await api.getInterviewFeedback(session.id);
      if (feedbackRes.success && feedbackRes.data) {
        setFeedback(feedbackRes.data);
        setStep('feedback');
      }
    }
  };

  if (step === 'start') {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mock Interview Practice</h1>
        <p className="text-gray-600 mb-8">Practice your interview skills and get detailed feedback</p>

        <div className="bg-white rounded-lg shadow-md p-8">
          <MessageSquare className="w-16 h-16 text-primary-600 mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-center text-gray-900 mb-4">
            Ready to Practice?
          </h2>
          <p className="text-center text-gray-600 mb-8">
            You'll go through 3 rounds: Technical, Managerial, and HR. Answer each question thoughtfully.
          </p>
          <button onClick={startInterview} className="btn-primary w-full">
            Start Interview
          </button>
        </div>
      </div>
    );
  }

  if (step === 'interview' && session) {
    const currentRound = session.rounds[currentRoundIdx];
    const currentQuestion = currentRound.questions[currentQuestionIdx];
    const totalQuestions = session.rounds.reduce((sum, r) => sum + r.questions.length, 0);
    const answeredQuestions = session.rounds.slice(0, currentRoundIdx).reduce((sum, r) => sum + r.questions.length, 0) + currentQuestionIdx;

    return (
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-900">{currentRound.title}</h2>
            <span className="text-sm text-gray-600">
              Question {answeredQuestions + 1} of {totalQuestions}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all"
              style={{ width: `${(answeredQuestions / totalQuestions) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <h3 className="text-xl font-medium text-gray-900 mb-6">{currentQuestion.question}</h3>

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="input-field mb-4"
            rows={8}
            placeholder="Type your answer here..."
          />

          <button
            onClick={submitAnswer}
            disabled={!answer.trim()}
            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
            {currentQuestionIdx < currentRound.questions.length - 1 || currentRoundIdx < session.rounds.length - 1
              ? 'Submit & Continue'
              : 'Submit & Finish'}
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Tip:</strong> Provide specific examples and explain your thought process clearly.
          </p>
        </div>
      </div>
    );
  }

  if (step === 'feedback' && feedback) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg p-8 text-white mb-6">
          <h1 className="text-3xl font-bold mb-4">Interview Complete!</h1>
          <div className="text-6xl font-bold mb-2">{feedback.overallScore}%</div>
          <div className="text-primary-100">Overall Score</div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Strengths</h3>
            <ul className="space-y-2">
              {feedback.strengths.map((strength, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Areas to Improve</h3>
            <ul className="space-y-2">
              {feedback.areasToImprove.map((area, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700">
                  <span className="text-yellow-500 mt-1">→</span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommendations</h3>
            <ul className="space-y-2">
              {feedback.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          onClick={() => {
            setStep('start');
            setSession(null);
            setCurrentRoundIdx(0);
            setCurrentQuestionIdx(0);
            setFeedback(null);
          }}
          className="btn-primary w-full mt-6"
        >
          Practice Again
        </button>
      </div>
    );
  }

  return null;
}
