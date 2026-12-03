import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Calculator, PenTool, Terminal, GraduationCap, LibraryBig, CheckCircle } from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Learn SQL', path: '/learn', icon: BookOpen },
  { name: 'SQL Functions', path: '/functions', icon: Calculator },
  { name: 'Written Exam Skills', path: '/writing', icon: PenTool },
  { name: 'SQL Playground', path: '/playground', icon: Terminal },
  { name: 'Practice Center', path: '/practice', icon: GraduationCap },
  { name: 'Flashcards', path: '/flashcards', icon: LibraryBig },
  { name: 'Mock Exams', path: '/mock-exams', icon: CheckCircle },
];

export function Sidebar() {
  const location = useLocation();
  
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h1 className="text-xl font-bold mb-8">DBMS SQL Exam Lab</h1>
      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 p-3 rounded-lg mb-2 ${
                isActive ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
