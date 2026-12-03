import { useState } from 'react';
import { executeQuery, getTableData } from '../db/sqlite';

const modules = [
  {
    id: 1,
    title: 'Module 1: Understanding Database Tables',
    description: 'Learn what databases, tables, rows, columns, and records are.',
    content: `
A database stores information inside structured **Tables**. 
- **Columns** (Fields): Define the attributes or categories of data (e.g., id, first_name, last_name, age).
- **Rows** (Records): Represent individual entries (e.g., a specific person).
- **Primary Key**: A unique identifier for each record (e.g., id).
`,
    exampleQuery: 'SELECT * FROM tbl_person;'
  },
  {
    id: 2,
    title: 'Module 2: Understanding WHERE Conditions',
    description: 'Filter rows based on specific conditions using operators (=, !=, >, <, AND, OR, LIKE).',
    content: `
The **WHERE** clause filters records that fulfill a specified condition.
Operators taught in class:
- \`=\` : Equal to
- \`!=\` or \`<>\` : Not equal to
- \`>\` , \`<\` , \`>=\` , \`<=\` : Greater / Less than
- \`AND\` / \`OR\` : Combine conditions
- \`LIKE\` : Pattern matching (e.g., LIKE 'A%')
`,
    exampleQuery: "SELECT * FROM tbl_person WHERE age >= 22;"
  },
  {
    id: 3,
    title: 'Module 3: SELECT Statements',
    description: 'Retrieve data from one or more columns in a table.',
    content: `
Basic SELECT syntax:
\`\`\`sql
SELECT column1, column2 
FROM table_name 
WHERE condition;
\`\`\`
Use \`*\` to select all columns.
`,
    exampleQuery: "SELECT first_name, age FROM tbl_person WHERE age > 20;"
  },
  {
    id: 4,
    title: 'Module 4: INSERT Statements',
    description: 'Add new records into a database table.',
    content: `
INSERT syntax:
\`\`\`sql
INSERT INTO table_name 
VALUES (val1, val2, val3);
\`\`\`
**Important Distinction**: INSERT statements do not use WHERE conditions because you are adding a brand new record, not modifying existing ones.
`,
    exampleQuery: "INSERT INTO tbl_person VALUES (6, 'Elena', 'Ramos', 23);"
  },
  {
    id: 5,
    title: 'Module 5: UPDATE Statements',
    description: 'Modify existing records in a table.',
    content: `
UPDATE syntax:
\`\`\`sql
UPDATE table_name 
SET column1 = value1, column2 = value2 
WHERE condition;
\`\`\`
**Warning**: Always include a WHERE clause. Omission of WHERE will modify **every single row** in the table!
`,
    exampleQuery: "UPDATE tbl_person SET age = 21 WHERE id = 2;"
  },
  {
    id: 6,
    title: 'Module 6: DELETE Statements',
    description: 'Remove records from a table.',
    content: `
DELETE syntax:
\`\`\`sql
DELETE FROM table_name 
WHERE condition;
\`\`\`
**Warning**: Omitting WHERE will delete **all records** in the table.
`,
    exampleQuery: "DELETE FROM tbl_person WHERE id = 4;"
  }
];

export function LearnSQL() {
  const [selectedModule, setSelectedModule] = useState(modules[0]);
  const [queryInput, setQueryInput] = useState(modules[0].exampleQuery);
  const [result, setResult] = useState<any>(null);

  const handleRun = () => {
    const res = executeQuery(queryInput);
    setResult(res);
  };

  const tableData = getTableData('tbl_person');

  return (
    <div className="p-8 flex gap-8">
      <div className="w-1/3 bg-white p-4 rounded-lg shadow border">
        <h2 className="text-xl font-bold mb-4">Learning Modules</h2>
        <div className="space-y-2">
          {modules.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setSelectedModule(m);
                setQueryInput(m.exampleQuery);
                setResult(null);
              }}
              className={`w-full text-left p-3 rounded-lg border transition ${
                selectedModule.id === m.id ? 'bg-blue-50 border-blue-500 font-semibold' : 'hover:bg-gray-50'
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>
      </div>

      <div className="w-2/3 bg-white p-6 rounded-lg shadow border">
        <h2 className="text-2xl font-bold mb-2">{selectedModule.title}</h2>
        <p className="text-gray-600 mb-6">{selectedModule.description}</p>

        <div className="bg-gray-50 p-4 rounded-lg border mb-6 whitespace-pre-line text-sm">
          {selectedModule.content}
        </div>

        <div className="mb-6">
          <h3 className="font-semibold mb-2">Interactive Example Query</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              className="flex-1 p-2 border rounded font-mono text-sm"
            />
            <button
              onClick={handleRun}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Run Query
            </button>
          </div>
        </div>

        {result && (
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Result:</h3>
            {result.error ? (
              <div className="bg-red-50 text-red-600 p-3 rounded border border-red-200 text-sm">
                {result.error}
              </div>
            ) : result.message ? (
              <div className="bg-green-50 text-green-600 p-3 rounded border border-green-200 text-sm">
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
            )}
          </div>
        )}

        <div>
          <h3 className="font-semibold mb-2">Current Table State (tbl_person)</h3>
          <div className="overflow-x-auto border rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b">
                  {tableData.columns.map((c: any) => (
                    <th key={c} className="p-2 border-r text-sm">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableData.values.map((row: any[], i: number) => (
                  <tr key={i} className="border-b">
                    {row.map((val: any, j: number) => (
                      <td key={j} className="p-2 border-r text-sm">{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
