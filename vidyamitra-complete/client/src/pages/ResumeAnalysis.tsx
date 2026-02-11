import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { CheckCircle, AlertCircle, TrendingUp, Award } from 'lucide-react';
import { ResumeAnalysis as ResumeAnalysisType } from '@shared/types';

export default function ResumeAnalysis() {
  const [analysis, setAnalysis] = useState<ResumeAnalysisType | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAnalysis = async () => {
      const response = await api.analyzeResume();
      if (response.success && response.data) {
        setAnalysis(response.data);
      }
      setLoading(false);
    };
    fetchAnalysis();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Analyzing your resume...</p>
        </div>
      </div>
    );
  }

  if (!analysis) return <div>Error loading analysis</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Analysis</h1>
      <p className="text-gray-600 mb-8">Here's your comprehensive profile evaluation</p>

      {/* Overall Score */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg p-8 text-white mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Overall Profile Score</h2>
            <p className="text-primary-100">Based on industry standards and best practices</p>
          </div>
          <div className="text-right">
            <div className="text-6xl font-bold">{analysis.overallScore}%</div>
            <div className="flex items-center gap-2 mt-2 justify-end">
              <Award className="w-5 h-5" />
              <span>{analysis.overallScore >= 80 ? 'Excellent' : analysis.overallScore >= 60 ? 'Good' : 'Needs Work'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Identified Skills */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Identified Skills</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {analysis.identifiedSkills.map((skill, index) => (
            <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <div>
                <div className="font-medium text-sm text-gray-900">{skill.skill}</div>
                <div className="text-xs text-gray-500 capitalize">{skill.proficiencyLevel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Strengths</h3>
        <ul className="space-y-3">
          {analysis.strengths.map((strength, index) => (
            <li key={index} className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{strength}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommendations</h3>
        <div className="space-y-4">
          {analysis.recommendations.map((rec, index) => (
            <div key={index} className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-r-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{rec.title}</h4>
                  <p className="text-sm text-gray-700">{rec.description}</p>
                  <span className="inline-block mt-2 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded">
                    {rec.priority} priority
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => navigate('/career/domain')}
        className="btn-primary w-full"
      >
        Continue to Domain Selection
      </button>
    </div>
  );
}
