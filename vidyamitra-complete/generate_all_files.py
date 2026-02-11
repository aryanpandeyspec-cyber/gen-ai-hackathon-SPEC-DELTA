#!/usr/bin/env python3
import os

base = "/home/claude/vidyamitra-complete"

files = {
    # =================================================================
    # SHARED TYPES
    # =================================================================
    "shared/types.ts": '''// Shared TypeScript types between client and server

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
''',

    # =================================================================
    # SERVER - INDEX
    # =================================================================
    "server/index.ts": '''import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import authRoutes from './routes/auth';
import resumeRoutes from './routes/resume';
import careerRoutes from './routes/career';
import quizRoutes from './routes/quiz';
import interviewRoutes from './routes/interview';
import progressRoutes from './routes/progress';
import jobsRoutes from './routes/jobs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/career', careerRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/interview', interviewRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/jobs', jobsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/index.html'));
  });
}

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\\n🚀 VidyaMitra Server Started`);
  console.log(`📡 API Server: http://localhost:${PORT}`);
  console.log(`🌐 Frontend: http://localhost:5173`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}\\n`);
});
''',

    # =================================================================
    # SERVER - USER MODEL
    # =================================================================
    "server/models/User.ts": '''import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

export interface UserData {
  id: string;
  email: string;
  password: string;
  name: string;
  createdAt: Date;
}

class UserStore {
  private users: Map<string, UserData> = new Map();
  private emailIndex: Map<string, string> = new Map();

  constructor() {
    // Add demo user
    this.createUser('demo@vidyamitra.com', 'demo123', 'Demo User');
  }

  async createUser(email: string, password: string, name: string): Promise<UserData> {
    if (this.emailIndex.has(email)) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user: UserData = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      name,
      createdAt: new Date(),
    };

    this.users.set(user.id, user);
    this.emailIndex.set(email, user.id);
    return user;
  }

  async findByEmail(email: string): Promise<UserData | null> {
    const userId = this.emailIndex.get(email);
    return userId ? this.users.get(userId) || null : null;
  }

  async findById(id: string): Promise<UserData | null> {
    return this.users.get(id) || null;
  }

  async validatePassword(email: string, password: string): Promise<UserData | null> {
    const user = await this.findByEmail(email);
    if (!user) return null;

    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }
}

export const userStore = new UserStore();
''',

    # =================================================================
    # SERVER - AUTH MIDDLEWARE
    # =================================================================
    "server/middleware/auth.ts": '''import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface AuthRequest extends Request {
  userId?: string;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ success: false, error: 'No token provided' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid token' });
  }
};
''',
}

for filepath, content in files.items():
    full_path = os.path.join(base, filepath)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w') as f:
        f.write(content)
    print(f"✅ {filepath}")

print("\n🎉 Part 1 Complete!")
