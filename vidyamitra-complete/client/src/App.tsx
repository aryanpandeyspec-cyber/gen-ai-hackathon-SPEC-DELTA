import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './utils/AuthContext';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CareerStart from './pages/CareerStart';
import ResumeBuilder from './pages/ResumeBuilder';
import ResumeAnalysis from './pages/ResumeAnalysis';
import DomainSelection from './pages/DomainSelection';
import JobRoleSelection from './pages/JobRoleSelection';
import LearningPlan from './pages/LearningPlan';
import Quiz from './pages/Quiz';
import Interview from './pages/Interview';
import Progress from './pages/Progress';
import Jobs from './pages/Jobs';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="career/start" element={<CareerStart />} />
            <Route path="resume/build" element={<ResumeBuilder />} />
            <Route path="resume/analyze" element={<ResumeAnalysis />} />
            <Route path="career/domain" element={<DomainSelection />} />
            <Route path="career/job-role" element={<JobRoleSelection />} />
            <Route path="career/plan" element={<LearningPlan />} />
            <Route path="quiz" element={<Quiz />} />
            <Route path="interview" element={<Interview />} />
            <Route path="progress" element={<Progress />} />
            <Route path="jobs" element={<Jobs />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
