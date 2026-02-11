import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Brain,
  MessageSquare,
  TrendingUp,
  Briefcase,
  GraduationCap
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { name: 'Career Journey', to: '/career/start', icon: GraduationCap },
  { name: 'Resume', to: '/resume/build', icon: FileText },
  { name: 'Learning Plan', to: '/career/plan', icon: BookOpen },
  { name: 'Quiz', to: '/quiz', icon: Brain },
  { name: 'Interview Practice', to: '/interview', icon: MessageSquare },
  { name: 'Progress', to: '/progress', icon: TrendingUp },
  { name: 'Job Opportunities', to: '/jobs', icon: Briefcase },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg text-gray-800">VidyaMitra</h2>
            <p className="text-xs text-gray-500">Career Agent</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg p-4 text-white">
          <p className="font-semibold text-sm mb-1">Need Help?</p>
          <p className="text-xs opacity-90 mb-3">Check our documentation</p>
          <button className="w-full bg-white text-primary-700 px-3 py-1.5 rounded text-sm font-medium hover:bg-gray-50">
            View Docs
          </button>
        </div>
      </div>
    </aside>
  );
}
