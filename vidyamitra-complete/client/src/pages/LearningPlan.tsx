import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../services/api';
import { LearningPlan as LearningPlanType } from '@shared/types';
import { BookOpen, CheckCircle, Clock, ExternalLink } from 'lucide-react';

export default function LearningPlan() {
  const [plan, setPlan] = useState<LearningPlanType | null>(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const fetchPlan = async () => {
      const jobRoleId = location.state?.jobRoleId || '1';
      const response = await api.getLearningPlan(jobRoleId);
      if (response.success && response.data) {
        setPlan(response.data);
      }
      setLoading(false);
    };
    fetchPlan();
  }, [location]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating your learning plan...</p>
        </div>
      </div>
    );
  }

  if (!plan) return <div>Error loading plan</div>;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{plan.title}</h1>
      <p className="text-gray-600 mb-8">{plan.duration}-week personalized learning journey</p>

      <div className="space-y-6">
        {plan.weeks.map((week) => (
          <div key={week.weekNumber} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-primary-50 border-l-4 border-primary-600 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Week {week.weekNumber}: {week.title}
              </h3>
              <ul className="space-y-1">
                {week.objectives.map((obj, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Tasks</h4>
              <div className="space-y-3 mb-6">
                {week.tasks.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      className="mt-1"
                      readOnly
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{task.title}</div>
                      <div className="text-sm text-gray-600">{task.description}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-500">{task.duration} minutes</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
              <div className="space-y-3">
                {week.resources.map((resource, idx) => (
                  <a
                    key={idx}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
                  >
                    <BookOpen className="w-6 h-6 text-primary-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{resource.title}</div>
                      <div className="text-sm text-gray-600">{resource.provider}</div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
