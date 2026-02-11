// Shared TypeScript types between client and server

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: User;
  message?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface Resume {
  id: string;
  userId: string;
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string[];
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  summary?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  grade?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  responsibilities: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface ResumeAnalysis {
  overallScore: number;
  identifiedSkills: SkillAnalysis[];
  strengths: string[];
  recommendations: Recommendation[];
}

export interface SkillAnalysis {
  skill: string;
  category: string;
  proficiencyLevel: string;
  relevance: number;
}

export interface Recommendation {
  type: string;
  priority: string;
  title: string;
  description: string;
}

export interface Domain {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface JobRole {
  id: string;
  title: string;
  domain: string;
  description: string;
  requiredSkills: string[];
  experience: string;
  salaryRange?: { min: number; max: number; currency: string };
}

export interface EligibilityCheck {
  overallMatch: number;
  skillsMatch: SkillMatch;
  strengths: string[];
  gaps: SkillGap[];
  recommendations: string[];
}

export interface SkillMatch {
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
}

export interface SkillGap {
  skill: string;
  requiredLevel: string;
  priority: string;
}

export interface LearningPlan {
  id: string;
  title: string;
  duration: number;
  weeks: WeeklyPlan[];
}

export interface WeeklyPlan {
  weekNumber: number;
  title: string;
  objectives: string[];
  tasks: LearningTask[];
  resources: LearningResource[];
}

export interface LearningTask {
  id: string;
  title: string;
  description: string;
  type: string;
  duration: number;
  completed: boolean;
}

export interface LearningResource {
  title: string;
  type: string;
  url: string;
  provider: string;
  thumbnail?: string;
  duration?: number;
  free: boolean;
}

export interface Quiz {
  id: string;
  topic: string;
  difficulty: string;
  questions: Question[];
  totalQuestions: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  userAnswer?: number;
}

export interface QuizResult {
  quizId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  questions: QuestionResult[];
}

export interface QuestionResult {
  questionId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  userAnswer?: number;
  isCorrect: boolean;
  explanation?: string;
}

export interface InterviewSession {
  id: string;
  userId: string;
  jobRoleId: string;
  rounds: InterviewRound[];
  currentRound: number;
  currentQuestion: number;
  status: string;
}

export interface InterviewRound {
  roundNumber: number;
  type: string;
  title: string;
  questions: InterviewQuestion[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  type: string;
  difficulty: string;
  userAnswer?: string;
  feedback?: QuestionFeedback;
}

export interface QuestionFeedback {
  score: number;
  strengths: string[];
  improvements: string[];
  overallComment: string;
}

export interface InterviewFeedback {
  sessionId: string;
  overallScore: number;
  strengths: string[];
  areasToImprove: string[];
  skillGaps: string[];
  recommendations: string[];
}

export interface UserProgress {
  userId: string;
  totalQuizzesTaken: number;
  averageQuizScore: number;
  totalInterviewsTaken: number;
  averageInterviewScore: number;
  learningStreak: number;
  quizHistory: QuizHistory[];
  interviewHistory: InterviewHistory[];
}

export interface QuizHistory {
  quizId: string;
  topic: string;
  difficulty: string;
  score: number;
  totalQuestions: number;
  takenAt: Date;
}

export interface InterviewHistory {
  sessionId: string;
  jobRole: string;
  overallScore: number;
  completedAt: Date;
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  locationType: string;
  employmentType: string;
  salaryMin: number;
  salaryMax: number;
  description: string;
  requirements: string[];
  skills: string[];
  applicationUrl: string;
  matchScore?: number;
}

export interface DashboardData {
  user: User;
  stats: DashboardStats;
  recentActivity: Activity[];
}

export interface DashboardStats {
  profileCompletion: number;
  quizzesTaken: number;
  interviewsPracticed: number;
  skillsAcquired: number;
}

export interface Activity {
  id: string;
  type: string;
  title: string;
  description: string;
  timestamp: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
