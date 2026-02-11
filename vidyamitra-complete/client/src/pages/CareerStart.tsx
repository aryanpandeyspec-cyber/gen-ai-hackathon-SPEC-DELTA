import { useState } from 'react';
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
