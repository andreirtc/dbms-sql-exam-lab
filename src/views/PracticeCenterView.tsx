import { useState } from 'react';
import { practiceQuestionsList, PracticeQuestion } from '../data/examData';
import { executeQuery } from '../db/sqlite';

export function PracticeCenterView() {
  const [selectedQuestion, setSelectedQuestion] = useState<PracticeQuestion>(practiceQuestionsList[0]);
  const [userQuery, setUserQuery] = useState('');
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = () => {
    // Basic semantical check or execution check
    const trimmedUser = userQuery.trim().toLowerCase().replace(/\s+/g, ' ');
    const trimmedExpected = selectedQuestion.expectedQuery.trim().toLowerCase().replace(/\s+/g, ' ');

    if (trimmedUser === trimmedExpected) {
      setFeedback({ success: true, message: 'Correct! Your SQL statement matches the expected query.' });
    } else {
      // Try executing both or checking structure
      try {
        const res = executeQuery(userQuery);
        if (res.error) {
          setFeedback({ success: false, message: `SQL Execution Error: ${res.error}` });
        } else {
          setFeedback({ success: false, message: 'Query executed successfully, but does not match expected output or exact form. Review your WHERE condition or column names.' });
        }
      } catch (e: any) {
        setFeedback({ success: false, message: `Incorrect: ${e.message}` });
      }
    }
  };

  return (
    <div className="p-8 flex gap-8">
      <div className="w-1/3 bg-white p-4 rounded-lg shadow border max-h-[85vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Practice Exercises</h2>
        <div className="space-y-2">
          {practiceQuestionsList.map((q) => (
            <button
              key={q.id}
              onClick={() => {
                setSelectedQuestion(q);
                setUserQuery('');
                setFeedback(null);
              }}
              className={`w-full text-left p-3 rounded-lg border transition ${
                selectedQuestion.id === q.id ? 'bg-blue-50 border-blue-500 font-semibold' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-blue-600 uppercase">{q.type}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  q.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                  q.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                }`}>
                  {q.difficulty}
                </span>
              </div>
              <p className="text-sm truncate">{q.question}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="w-2/3 bg-white p-6 rounded-lg shadow border overflow-y-auto max-h-[85vh]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Practice Question</h2>
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm font-semibold">{selectedQuestion.difficulty}</span>
        </div>

        <p className="text-gray-800 text-lg mb-6">{selectedQuestion.question}</p>

        <div className="mb-6">
          <h3 className="font-semibold mb-2 text-sm text-gray-600">Reference Table ({selectedQuestion.table})</h3>
          <div className="overflow-x-auto border rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b">
                  {selectedQuestion.schema.columns.map((c) => (
                    <th key={c} className="p-2 border-r text-xs">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selectedQuestion.schema.rows.map((row, i) => (
                  <tr key={i} className="border-b">
                    {row.map((val, j) => (
                      <td key={j} className="p-2 border-r text-xs">{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold mb-2">Your SQL Query</h3>
          <textarea
            rows={4}
            value={userQuery}
            onChange={(e) => setUserQuery(e.target.value)}
            className="w-full p-4 border rounded font-mono text-sm bg-gray-50 mb-2"
            placeholder="Type your SQL query here..."
          />
          <div className="flex justify-between items-center">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-semibold"
            >
              Submit Answer
            </button>
            <span className="text-xs text-gray-500 italic">Hint: {selectedQuestion.hint}</span>
          </div>
        </div>

        {feedback && (
          <div className={`p-4 rounded border text-sm ${feedback.success ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
            <p className="font-semibold">{feedback.success ? 'Success!' : 'Feedback:'}</p>
            <p>{feedback.message}</p>
            {!feedback.success && (
              <div className="mt-2 pt-2 border-t border-red-200">
                <span className="font-semibold">Expected Solution: </span>
                <code className="bg-white px-2 py-1 rounded font-mono text-xs">{selectedQuestion.expectedQuery}</code>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
