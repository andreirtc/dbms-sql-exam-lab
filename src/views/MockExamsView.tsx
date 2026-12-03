import { useState } from 'react';
import { mockExamsList, MockExam } from '../data/examData';
import { executeQuery } from '../db/sqlite';

export function MockExamsView() {
  const [exam, setExam] = useState<MockExam | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleSubmit = () => {
    const evaluation = exam!.questions.map(q => {
      const userAnswer = answers[q.id] || '';
      const isCorrect = userAnswer.trim().toLowerCase().replace(/\s+/g, ' ') === q.expectedQuery.trim().toLowerCase().replace(/\s+/g, ' ');
      return { ...q, userAnswer, isCorrect };
    });
    setResults(evaluation);
    setSubmitted(true);
  };

  if (!exam) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-8">Mock Examinations</h1>
        <div className="grid gap-6">
          {mockExamsList.map(e => (
            <div key={e.id} className="bg-white p-6 rounded-lg shadow border">
              <h2 className="text-xl font-bold mb-2">{e.title}</h2>
              <p className="text-gray-600 mb-4">{e.questions.length} questions</p>
              <button 
                onClick={() => setExam(e)}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-semibold"
              >
                Start Exam
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">{exam.title}</h1>
      
      <div className="bg-white p-6 rounded-lg shadow border mb-6">
        <h3 className="font-semibold mb-2">Table: {exam.table}</h3>
        <div className="overflow-x-auto border rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b">
                  {exam.schema.columns.map((c) => (
                    <th key={c} className="p-2 border-r text-xs">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {exam.schema.rows.map((row, i) => (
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

      <div className="space-y-6">
        {exam.questions.map(q => (
          <div key={q.id} className="bg-white p-6 rounded-lg shadow border">
            <p className="font-semibold mb-2">{q.id}. {q.prompt}</p>
            <textarea
              rows={3}
              value={answers[q.id] || ''}
              onChange={(e) => setAnswers({...answers, [q.id]: e.target.value})}
              disabled={submitted}
              className="w-full p-4 border rounded font-mono text-sm bg-gray-50 mb-2"
              placeholder="Write your SQL here..."
            />
            {submitted && (
              <div className={`p-2 rounded text-sm ${results[q.id-1].isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {results[q.id-1].isCorrect ? 'Correct!' : `Incorrect. Expected: ${q.expectedQuery}`}
              </div>
            )}
          </div>
        ))}
      </div>

      {!submitted && (
        <button 
          onClick={handleSubmit}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold text-lg"
        >
          Submit Examination
        </button>
      )}
    </div>
  );
}
