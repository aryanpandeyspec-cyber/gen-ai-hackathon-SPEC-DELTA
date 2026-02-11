import { ApiResponse } from '@shared/types';

const API_BASE = '/api';

async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const token = localStorage.getItem('token');
  
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options?.headers,
    },
  });

  return response.json();
}

export const api = {
  // Auth
  login: (email: string, password: string) =>
    fetchAPI('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (email: string, password: string, name: string) =>
    fetchAPI('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),

  // Resume
  uploadResume: async (file: File) => {
    const formData = new FormData();
    formData.append('resume', file);
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_BASE}/resume/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    return response.json();
  },

  analyzeResume: () => fetchAPI('/resume/analyze', { method: 'POST' }),
  
  buildResume: (resumeData: any) =>
    fetchAPI('/resume/build', {
      method: 'POST',
      body: JSON.stringify({ resumeData }),
    }),

  getTemplates: () => fetchAPI('/resume/templates'),

  // Career
  getDomains: () => fetchAPI('/career/domains'),
  
  getRoles: (domain?: string) =>
    fetchAPI(`/career/roles${domain ? `?domain=${domain}` : ''}`),
  
  checkEligibility: (jobRoleId: string) =>
    fetchAPI('/career/eligibility', {
      method: 'POST',
      body: JSON.stringify({ jobRoleId }),
    }),

  getLearningPlan: (jobRoleId: string) =>
    fetchAPI('/career/plan', {
      method: 'POST',
      body: JSON.stringify({ jobRoleId }),
    }),

  // Quiz
  generateQuiz: (topic: string, difficulty: string, numQuestions: number) =>
    fetchAPI('/quiz/generate', {
      method: 'POST',
      body: JSON.stringify({ topic, difficulty, numQuestions }),
    }),

  submitQuiz: (quizId: string, answers: any[]) =>
    fetchAPI('/quiz/submit', {
      method: 'POST',
      body: JSON.stringify({ quizId, answers }),
    }),

  getQuizHistory: () => fetchAPI('/quiz/history'),

  // Interview
  startInterview: (jobRoleId: string) =>
    fetchAPI('/interview/start', {
      method: 'POST',
      body: JSON.stringify({ jobRoleId }),
    }),

  submitAnswer: (sessionId: string, questionId: string, answer: string) =>
    fetchAPI('/interview/answer', {
      method: 'POST',
      body: JSON.stringify({ sessionId, questionId, answer }),
    }),

  getInterviewFeedback: (sessionId: string) =>
    fetchAPI(`/interview/${sessionId}/feedback`),

  // Progress
  getProgress: () => fetchAPI('/progress'),
  getStats: () => fetchAPI('/progress/stats'),

  // Jobs
  getJobs: () => fetchAPI('/jobs'),
  getJob: (id: string) => fetchAPI(`/jobs/${id}`),
};
