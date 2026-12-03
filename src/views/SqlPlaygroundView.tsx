import { useState, useEffect } from 'react';
import { executeQuery, getTableData, resetDefaultDatabase, initDatabase } from '../db/sqlite';

export function SqlPlaygroundView() {
  const [query, setQuery] = useState("SELECT * FROM tbl_person WHERE age > 20;");
  const [result, setResult] = useState<any>(null);
  const [tableData, setTableData] = useState(getTableData('tbl_person'));
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    initDatabase().then(() => {
      setTableData(getTableData('tbl_person'));
    });
  }, []);

  const handleRun = () => {
    const res = executeQuery(query);
    setResult(res);
    setTableData(getTableData('tbl_person'));
    setHistory([query, ...history]);
  };

  const handleReset = () => {
    import('../db/sqlite').then(mod => {
      mod.initDatabase().then(db => {
        mod.resetDefaultDatabase(db);
        setTableData(getTableData('tbl_person'));
        setResult({ columns: [], values: [], message: 'Database reset to original state.' });
      });
    });
  };

  return (
    <div className="p-8 flex gap-8">
      <div className="w-2/3">
        <div className="bg-white p-6 rounded-lg shadow border mb-6">
          <h2 className="text-2xl font-bold mb-4">SQL Playground</h2>
          <p className="text-gray-600 mb-4">Type and execute MySQL-compatible SQL queries against the practice database.</p>

          <textarea
            rows={5}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full p-4 border rounded font-mono text-sm bg-gray-50 mb-4"
            placeholder="Enter SQL statement..."
          />

          <div className="flex gap-4">
            <button
              onClick={handleRun}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-semibold"
            >
              Run Query
            </button>
            <button
              onClick={handleReset}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded hover:bg-gray-300 font-semibold"
            >
              Reset Database
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <h3 className="text-xl font-semibold mb-4">Execution Result</h3>
          {result ? (
            result.error ? (
              <div className="bg-red-50 text-red-600 p-4 rounded border border-red-200 text-sm font-mono">
                {result.error}
              </div>
            ) : result.message ? (
              <div className="bg-green-50 text-green-600 p-4 rounded border border-green-200 text-sm">
                {result.message}
              </div>
            ) : (
              <div className="overflow-x-auto border rounded">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100 border-b">
                      {result.columns.map((c: string) => (
                        <th key={c} className="p-2 border-r text-sm">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.values.map((row: any[], i: number) => (
                      <tr key={i} className="border-b">
                        {row.map((val: any, j: number) => (
                          <td key={j} className="p-2 border-r text-sm">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            <p className="text-gray-500 text-sm">Run a query to see results here.</p>
          )}
        </div>
      </div>

      <div className="w-1/3 flex flex-col gap-6">
        <div className="bg-white p-6 rounded-lg shadow border">
          <h3 className="text-xl font-semibold mb-4">Table Viewer (tbl_person)</h3>
          <div className="overflow-x-auto border rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b">
                  {tableData.columns.map((c: any) => (
                    <th key={c} className="p-2 border-r text-xs">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableData.values.map((row: any[], i: number) => (
                  <tr key={i} className="border-b">
                    {row.map((val: any, j: number) => (
                      <td key={j} className="p-2 border-r text-xs">{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border flex-1">
          <h3 className="text-xl font-semibold mb-4">Query History</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {history.map((h, i) => (
              <div
                key={i}
                onClick={() => setQuery(h)}
                className="bg-gray-50 p-2 rounded border font-mono text-xs cursor-pointer hover:bg-gray-100 truncate"
              >
                {h}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
