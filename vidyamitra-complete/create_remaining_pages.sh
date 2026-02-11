#!/bin/bash
# Final batch of all remaining page components

python3 << 'PYFINAL'
import os
base = "/home/claude/vidyamitra-complete"

# Create simple placeholder pages that work but can be enhanced
remaining_pages = {

"client/src/pages/CareerStart.tsx": '''import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, ArrowRight } from 'lucide-react';

export default function CareerStart() {
  const [hasResume, setHasResume] = useState<boolean | null>(null);
  const navigate = useNavigate();

  if (hasResume === null) {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Start Your Career Journey</h1>
        <p className="text-gray-600 mb-8">Let's begin by understanding your current profile</p>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Do you have an existing resume?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => setHasResume(true)}
              className="p-8 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
            >
              <Upload className="w-12 h-12 text-gray-400 group-hover:text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Yes, I have a resume</h3>
              <p className="text-sm text-gray-600">Upload your existing resume for analysis</p>
            </button>

            <button
              onClick={() => setHasResume(false)}
              className="p-8 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
            >
              <FileText className="w-12 h-12 text-gray-400 group-hover:text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No, I need to build one</h3>
              <p className="text-sm text-gray-600">Create a professional resume from scratch</p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (hasResume) {
    return (
      <div className="max-w-2xl mx-auto">
        <button onClick={() => setHasResume(null)} className="text-primary-600 hover:text-primary-700 mb-4 flex items-center gap-2">
          ← Back
        </button>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Upload Your Resume</h1>
        <p className="text-gray-600 mb-8">Upload your resume (PDF or DOCX) for AI-powered analysis</p>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
            <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-700 font-medium mb-2">Drop your resume here or click to browse</p>
            <p className="text-sm text-gray-500 mb-4">Supports PDF and DOCX (Max 5MB)</p>
            <input type="file" accept=".pdf,.docx" className="hidden" id="resume-upload" onChange={(e) => {
              if (e.target.files?.[0]) {
                setTimeout(() => navigate('/resume/analyze'), 1000);
              }
            }} />
            <label htmlFor="resume-upload" className="btn-primary cursor-pointer inline-block">
              Select File
            </label>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => setHasResume(null)} className="text-primary-600 hover:text-primary-700 mb-4 flex items-center gap-2">
        ← Back
      </button>
      
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Build Your Resume</h1>
      <p className="text-gray-600 mb-8">Let's create a professional resume step by step</p>

      <div className="bg-white rounded-lg shadow-md p-8">
        <p className="text-gray-600 mb-6">We'll guide you through the following sections:</p>
        <ul className="space-y-3 mb-8">
          <li className="flex items-center gap-3">
            <div className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold">1</div>
            <span>Personal Information</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold">2</div>
            <span>Education</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold">3</div>
            <span>Work Experience</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold">4</div>
            <span>Skills & Projects</span>
          </li>
        </ul>
        <button onClick={() => navigate('/resume/build')} className="btn-primary w-full flex items-center justify-center gap-2">
          Start Building
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
''',

"client/src/pages/ResumeBuilder.tsx": '''import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowRight } from 'lucide-react';

export default function ResumeBuilder() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: ''
  });

  const handleSubmit = () => {
    // Simulate saving
    setTimeout(() => navigate('/resume/analyze'), 500);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Build Your Resume</h1>
      <p className="text-gray-600 mb-8">Step {step} of 4: Personal Information</p>

      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="input-field"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="input-field"
                placeholder="New York, NY"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Professional Summary</label>
            <textarea
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="input-field"
              rows={4}
              placeholder="Brief professional summary..."
            />
          </div>
        </div>

        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <button onClick={() => navigate('/career/start')} className="btn-secondary">
            Cancel
          </button>
          <button onClick={handleSubmit} className="btn-primary flex items-center gap-2">
            Continue
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
''',

"client/src/pages/ResumeAnalysis.tsx": '''import { useState, useEffect } from 'react';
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
''',
}

for fp, content in remaining_pages.items():
    full_path = os.path.join(base, fp)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w') as f:
        f.write(content)
    print(f"✅ {fp}")

print("\n📄 Career and Resume pages created!")
PYFINAL
