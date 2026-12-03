import { useState } from 'react';

export function WrittenExamSkillsView() {
  const [practiceCode, setPracticeCode] = useState("SELECT *\nFROM tbl_person\nWHERE age > 20;");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleEvaluate = () => {
    // Basic checks for good formatting
    const lines = practiceCode.split('\n');
    let issues = [];
    if (lines.length < 2) {
      issues.push("Consider breaking clauses onto separate lines (e.g., SELECT on line 1, FROM on line 2).");
    }
    if (!practiceCode.includes('SELECT') && !practiceCode.includes('INSERT') && !practiceCode.includes('UPDATE') && !practiceCode.includes('DELETE')) {
      issues.push("Missing a valid SQL statement keyword.");
    }
    if (issues.length === 0) {
      setFeedback("Excellent handwritten presentation! Your clauses are clearly separated and easy for a professor to grade.");
    } else {
      setFeedback(issues.join(' '));
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Written Exam Training & Formatting</h1>
      <p className="text-gray-600 mb-8">Learn how to write clean, organized SQL on paper so your professor can grade it effortlessly.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border">
          <h2 className="text-xl font-semibold mb-4 text-red-600">❌ Messy / Hard to Grade SQL</h2>
          <pre className="bg-red-50 p-4 rounded font-mono text-sm text-red-900 border border-red-200">
{`UPDATE tbl_person SET last_name='Reyes',age=21 WHERE id=2;`}
          </pre>
          <p className="text-sm text-gray-600 mt-4">
            While technically valid, writing your entire query on a single line makes it prone to syntax omissions and difficult for the professor to check your WHERE conditions.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <h2 className="text-xl font-semibold mb-4 text-green-600">✅ Recommended Handwritten Format</h2>
          <pre className="bg-green-50 p-4 rounded font-mono text-sm text-green-900 border border-green-200">
{`UPDATE tbl_person SET
    last_name = 'Reyes',
    age = 21
WHERE id = 2;`}
          </pre>
          <p className="text-sm text-gray-600 mt-4">
            Placing clauses on separate lines, indenting SET assignments, and putting WHERE on its own line ensures crystal-clear readability on paper.
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow border mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Rules for Written Examinations</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><strong>Indentation is optional for execution, but mandatory for clarity</strong>: SQL does not care about your line breaks, but your professor does!</li>
          <li><strong>Capitalize Keywords</strong>: Write SELECT, FROM, WHERE, SET, INSERT INTO, DELETE FROM in UPPERCASE to distinguish them from table and column names.</li>
          <li><strong>Quote Text Values</strong>: Always wrap string literals in single quotes (e.g., <code className="bg-gray-100 px-1">\'Reyes\'</code>). Do not quote numbers.</li>
          <li><strong>Semicolons</strong>: Always finish your written statement with a semicolon (;).</li>
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg shadow border">
        <h2 className="text-xl font-semibold mb-4">SQL Written Answer Practice (Paper Simulation)</h2>
        <p className="text-gray-600 mb-4">Practice writing your SQL query with proper line breaks and indentation:</p>
        
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded mb-4 font-mono text-sm text-yellow-900">
          <strong>Instruction:</strong> Write a query to update the age to 25 for the person whose id is 3 in tbl_person.
        </div>

        <textarea
          rows={5}
          value={practiceCode}
          onChange={(e) => setPracticeCode(e.target.value)}
          className="w-full p-4 border rounded font-mono text-sm bg-gray-50 mb-4"
          placeholder="Write your multiline SQL query here..."
        />

        <div className="flex justify-between items-center">
          <button
            onClick={handleEvaluate}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-semibold"
          >
            Check Handwritten Presentation
          </button>
          {feedback && (
            <span className={`text-sm font-semibold ${feedback.includes('Excellent') ? 'text-green-600' : 'text-orange-600'}`}>
              {feedback}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
