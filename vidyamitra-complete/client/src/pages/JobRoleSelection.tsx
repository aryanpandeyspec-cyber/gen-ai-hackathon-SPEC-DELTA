import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { api } from '../services/api';
import { JobRole, EligibilityCheck } from '@shared/types';
import { Briefcase, CheckCircle, XCircle } from 'lucide-react';

export default function JobRoleSelection() {
  const [roles, setRoles] = useState<JobRole[]>([]);
  const [selectedRole, setSelectedRole] = useState<JobRole | null>(null);
  const [eligibility, setEligibility] = useState<EligibilityCheck | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchRoles = async () => {
      const response = await api.getRoles();
      if (response.success && response.data) {
        setRoles(response.data);
      }
    };
    fetchRoles();
  }, []);

  const checkEligibility = async (role: JobRole) => {
    setSelectedRole(role);
    setLoading(true);
    const response = await api.checkEligibility(role.id);
    if (response.success && response.data) {
      setEligibility(response.data);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Select Your Target Role</h1>
      <p className="text-gray-600 mb-8">Choose a job role to see your eligibility and get a personalized plan</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {roles.map((role) => (
            <div
              key={role.id}
              onClick={() => checkEligibility(role)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                selectedRole?.id === role.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <Briefcase className="w-6 h-6 text-primary-600 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{role.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{role.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {role.requiredSkills.slice(0, 3).map((skill) => (
                      <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {skill}
                      </span>
                    ))}
                    {role.requiredSkills.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        +{role.requiredSkills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          {loading && (
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Checking eligibility...</p>
            </div>
          )}

          {!loading && eligibility && selectedRole && (
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Eligibility Assessment</h3>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Match</span>
                  <span className="text-2xl font-bold text-primary-600">{eligibility.overallMatch}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-primary-600 h-3 rounded-full"
                    style={{ width: `${eligibility.overallMatch}%` }}
                  ></div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Matched Skills</h4>
                <div className="space-y-2">
                  {eligibility.skillsMatch.matchedSkills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-gray-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Skills to Develop</h4>
                <div className="space-y-2">
                  {eligibility.skillsMatch.missingSkills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-sm">
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-gray-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate('/career/plan', { state: { jobRoleId: selectedRole.id } })}
                className="btn-primary w-full"
              >
                Generate Learning Plan
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
