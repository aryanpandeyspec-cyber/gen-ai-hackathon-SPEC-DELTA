import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { UserProgress } from '@shared/types';
import { TrendingUp, Award, Brain, MessageSquare, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Progress() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      const response = await api.getProgress();
      if (response.success && response.data) {
        setProgress(response.data);
      }
      setLoading(false);
    };
    fetchProgress();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your progress...</p>
        </div>
      </div>
    );
  }

  if (!progress) return <div>Error loading progress</div>;

  const chartData = progress.quizHistory.slice(-5).map(q => ({
    name: q.topic,
    score: q.score,
  }));

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Learning Progress</h1>
      <p className="text-gray-600 mb-8">Track your journey and celebrate your achievements</p>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-2">
            <Brain className="w-8 h-8 text-purple-500" />
            <span className="text-2xl font-bold text-gray-900">{progress.totalQuizzesTaken}</span>
          </div>
          <div className="text-sm text-gray-600">Quizzes Taken</div>
          <div className="text-xs text-gray-500 mt-1">Avg: {progress.averageQuizScore}%</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-2">
            <MessageSquare className="w-8 h-8 text-green-500" />
            <span className="text-2xl font-bold text-gray-900">{progress.totalInterviewsTaken}</span>
          </div>
          <div className="text-sm text-gray-600">Interviews Practiced</div>
          <div className="text-xs text-gray-500 mt-1">Avg: {progress.averageInterviewScore}%</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-8 h-8 text-yellow-500" />
            <span className="text-2xl font-bold text-gray-900">{progress.learningStreak}</span>
          </div>
          <div className="text-sm text-gray-600">Day Streak</div>
          <div className="text-xs text-gray-500 mt-1">Keep it up!</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-gray-900">
              {Math.round((progress.averageQuizScore + progress.averageInterviewScore) / 2)}%
            </span>
          </div>
          <div className="text-sm text-gray-600">Overall Performance</div>
          <div className="text-xs text-gray-500 mt-1">Trending up</div>
        </div>
      </div>

      {/* Quiz Performance Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quiz Performance Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quiz History */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Quizzes</h2>
          <div className="space-y-4">
            {progress.quizHistory.map((quiz) => (
              <div key={quiz.quizId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Brain className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{quiz.topic}</div>
                    <div className="text-sm text-gray-500 capitalize">{quiz.difficulty}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">{quiz.score}%</div>
                  <div className="text-xs text-gray-500">{quiz.totalQuestions} questions</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interview History */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Interviews</h2>
          <div className="space-y-4">
            {progress.interviewHistory.map((interview) => (
              <div key={interview.sessionId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{interview.jobRole}</div>
                    <div className="text-sm text-gray-500">Mock Interview</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">{interview.overallScore}%</div>
                  <div className="text-xs text-gray-500">
                    {new Date(interview.completedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
