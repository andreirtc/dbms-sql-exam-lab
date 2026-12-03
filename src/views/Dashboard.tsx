import { Link } from 'react-router-dom';
import { Clock, CheckCircle, GraduationCap, ArrowRight, Terminal } from 'lucide-react';

export function Dashboard() {
  // Exam date: December 5
  const examDate = new Date('2026-12-05T00:00:00');
  const now = new Date();
  const diffTime = examDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <div className="p-8">
      <div className="bg-blue-900 text-white p-6 rounded-lg mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome to DBMS SQL Exam Lab</h1>
          <p className="text-blue-200">Prepare for your December 5 SQL examination with confidence.</p>
        </div>
        <div className="bg-blue-800 p-4 rounded-lg flex items-center gap-3">
          <Clock size={32} className="text-blue-300" />
          <div>
            <div className="text-sm text-blue-200">Exam Countdown</div>
            <div className="text-2xl font-bold">{diffDays > 0 ? `${diffDays} Days Left` : 'Exam Day!'}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center gap-4 mb-4">
            <GraduationCap className="text-blue-600" size={32} />
            <h3 className="text-xl font-semibold">Learn SQL Scope</h3>
          </div>
          <p className="text-gray-600 mb-4">Master SELECT, INSERT, UPDATE, DELETE with WHERE conditions and 17 string functions.</p>
          <Link to="/learn" className="text-blue-600 flex items-center gap-1 font-semibold hover:underline">
            Start Learning <ArrowRight size={16} />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center gap-4 mb-4">
            <Terminal className="text-green-600" size={32} />
            <h3 className="text-xl font-semibold">SQL Playground</h3>
          </div>
          <p className="text-gray-600 mb-4">Test your SQL statements against a real live database environment instantly.</p>
          <Link to="/playground" className="text-green-600 flex items-center gap-1 font-semibold hover:underline">
            Open Playground <ArrowRight size={16} />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center gap-4 mb-4">
            <CheckCircle className="text-purple-600" size={32} />
            <h3 className="text-xl font-semibold">Mock Exams</h3>
          </div>
          <p className="text-gray-600 mb-4">Take realistic timed mock examinations with automatic evaluation.</p>
          <Link to="/mock-exams" className="text-purple-600 flex items-center gap-1 font-semibold hover:underline">
            Take Mock Exam <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow border">
        <h3 className="text-xl font-semibold mb-4">Exam Guidelines & Scope Reminder</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>The professor will provide <strong>ONE database table</strong>.</li>
          <li>Formulate SQL statements for: <strong>SELECT, INSERT, UPDATE, DELETE, and Functions</strong>.</li>
          <li><strong>NO JOINs</strong>, subqueries, or advanced database topics are included.</li>
          <li>Practice proper handwritten formatting to score high on written paper exams!</li>
        </ul>
      </div>
    </div>
  );
}
