import { useState } from 'react';
import { sqlFunctionsList, SqlFunction } from '../data/examData';
import { executeQuery } from '../db/sqlite';

export function SqlFunctionsView() {
  const [selectedFunc, setSelectedFunc] = useState<SqlFunction>(sqlFunctionsList[0]);
  const [testInput, setTestInput] = useState(selectedFunc.example);
  const [output, setOutput] = useState<string | null>(null);

  const handleTest = () => {
    // Wrap the example in a SELECT statement to execute via sql.js
    const query = `SELECT ${testInput};`;
    const res = executeQuery(query);
    if (res.error) {
      setOutput(`Error: ${res.error}`);
    } else if (res.values && res.values.length > 0) {
      setOutput(String(res.values[0][0]));
    } else {
      setOutput('No result');
    }
  };

  const categories = Array.from(new Set(sqlFunctionsList.map(f => f.category)));

  return (
    <div className="p-8 flex gap-8">
      <div className="w-1/3 bg-white p-4 rounded-lg shadow border max-h-[85vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">17 SQL String Functions</h2>
        {categories.map((cat) => (
          <div key={cat} className="mb-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase">{cat}</h3>
            <div className="space-y-1">
              {sqlFunctionsList
                .filter(f => f.category === cat)
                .map((fn) => (
                  <button
                    key={fn.name}
                    onClick={() => {
                      setSelectedFunc(fn);
                      setTestInput(fn.example);
                      setOutput(null);
                    }}
                    className={`w-full text-left p-2 rounded text-sm transition ${
                      selectedFunc.name === fn.name ? 'bg-blue-50 text-blue-600 font-semibold border border-blue-300' : 'hover:bg-gray-50'
                    }`}
                  >
                    {fn.name}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="w-2/3 bg-white p-6 rounded-lg shadow border overflow-y-auto max-h-[85vh]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-blue-600">{selectedFunc.name}</h2>
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm font-semibold">{selectedFunc.category}</span>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-1">Correct Syntax</h3>
          <code className="bg-gray-100 p-2 rounded block font-mono text-sm">{selectedFunc.syntax}</code>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-1">Explanation</h3>
          <p className="text-gray-600">{selectedFunc.explanation}</p>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-2">Parameters</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            {selectedFunc.parameters.map((p, i) => (
              <li key={i}><strong>{p.name}</strong>: {p.description}</li>
            ))}
          </ul>
        </div>

        <div className="mb-6 bg-gray-50 p-4 rounded border">
          <h3 className="font-semibold text-gray-700 mb-2">Interactive Tester</h3>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              className="flex-1 p-2 border rounded font-mono text-sm"
              placeholder="Enter function expression e.g. CONCAT('A', 'B')"
            />
            <button
              onClick={handleTest}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
            >
              Test
            </button>
          </div>
          {output !== null && (
            <div className="text-sm">
              <span className="font-semibold">Output: </span>
              <span className="font-mono text-green-700">{output}</span>
            </div>
          )}
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-1">Practical Database Example</h3>
          <code className="bg-gray-100 p-2 rounded block font-mono text-sm text-blue-800">{selectedFunc.dbExample}</code>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-red-50 p-4 rounded border border-red-200">
            <h4 className="font-semibold text-red-700 mb-1">Common Mistakes</h4>
            <p className="text-sm text-red-600">{selectedFunc.commonMistakes}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
            <h4 className="font-semibold text-yellow-700 mb-1">Memory Trick</h4>
            <p className="text-sm text-yellow-800">{selectedFunc.memoryTrick}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
