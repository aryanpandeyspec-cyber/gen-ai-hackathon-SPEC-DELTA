import { useAuth } from '../utils/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Map,
  BookOpen,
  Brain,
  MessageSquare,
  TrendingUp,
  Briefcase,
  Award,
  Clock,
  Target
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const modules = [
    {
      title: 'Resume Evaluation',
      description: 'Upload or build your resume and get AI-powered feedback',
      icon: FileText,
      color: 'bg-blue-500',
      link: '/career/start'
    },
    {
      title: 'Skill Mapping',
      description: 'Discover your skills and identify gaps for your target role',
      icon: Map,
      color: 'bg-purple-500',
      link: '/career/domain'
    },
    {
      title: 'Learning Plan',
      description: 'Get a personalized 4-week learning journey',
      icon: BookOpen,
      color: 'bg-green-500',
      link: '/career/plan'
    },
    {
      title: 'Quiz Performance',
      description: 'Test your knowledge and track your progress',
      icon: Brain,
      color: 'bg-yellow-500',
      link: '/quiz'
    },
    {
      title: 'Interview Practice',
      description: 'Practice mock interviews and get detailed feedback',
      icon: MessageSquare,
      color: 'bg-red-500',
      link: '/interview'
    },
    {
      title: 'Job Opportunities',
      description: 'Browse matched job listings based on your profile',
      icon: Briefcase,
      color: 'bg-indigo-500',
      link: '/jobs'
    }
  ];

  const recentActivity = [
    { id: 1, type: 'quiz', title: 'Completed JavaScript Quiz', time: '2 hours ago', score: 85 },
    { id: 2, type: 'interview', title: 'Practiced Technical Interview', time: '1 day ago', score: 78 },
    { id: 3, type: 'learning', title: 'Finished Week 1 Tasks', time: '2 days ago', score: null },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-gray-600">Continue your career journey and achieve your goals</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Profile Completion</span>
            <Target className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">85%</div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Quizzes Taken</span>
            <Brain className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">8</div>
          <div className="text-sm text-gray-500 mt-1">Avg score: 82%</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Interviews Practiced</span>
            <MessageSquare className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">3</div>
          <div className="text-sm text-gray-500 mt-1">Avg score: 75%</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Learning Streak</span>
            <Award className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">7 days</div>
          <div className="text-sm text-gray-500 mt-1">Keep it up!</div>
        </div>
      </div>

      {/* Main Modules */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Career Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <div
              key={module.title}
              onClick={() => navigate(module.link)}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className={`${module.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <module.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{module.title}</h3>
              <p className="text-sm text-gray-600">{module.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {recentActivity.map((activity, index) => (
            <div
              key={activity.id}
              className={`p-4 flex items-center justify-between ${
                index !== recentActivity.length - 1 ? 'border-b border-gray-200' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  {activity.type === 'quiz' && <Brain className="w-5 h-5 text-purple-600" />}
                  {activity.type === 'interview' && <MessageSquare className="w-5 h-5 text-green-600" />}
                  {activity.type === 'learning' && <BookOpen className="w-5 h-5 text-blue-600" />}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{activity.title}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{activity.time}</span>
                  </div>
                </div>
              </div>
              {activity.score && (
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">{activity.score}%</div>
                  <div className="text-xs text-gray-500">Score</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
