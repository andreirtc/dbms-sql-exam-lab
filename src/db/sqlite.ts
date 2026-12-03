import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';

type SqlDatabase = any;
let SQL: any = null;
let db: SqlDatabase | null = null;

export const defaultRows = [[1, 'Maria', 'Santos', 22], [2, 'Juan', 'Reyes', 20], [3, 'Ana', 'Cruz', 25], [4, 'Pedro', 'Dela Cruz', 19], [5, 'Jose', 'Rizal', 30]];
export const personColumns = ['id', 'first_name', 'last_name', 'age'];

function pad(value: string | null, length: number, fill: string | null, left: boolean) {
  if (value == null || !fill) return null;
  if (length <= value.length) return value.slice(0, Math.max(0, length));
  const extra = fill.repeat(Math.ceil((length - value.length) / fill.length)).slice(0, length - value.length);
  return left ? extra + value : value + extra;
}

function addMySqlFunctions(database: SqlDatabase) {
  const asText = (value: unknown) => value == null ? null : String(value);
  database.create_function('CONCAT', (...values: unknown[]) => values.some(value => value == null) ? null : values.join(''));
  database.create_function('CONCAT_WS', (separator: unknown, ...values: unknown[]) => separator == null ? null : values.filter(value => value != null).join(String(separator)));
  database.create_function('LCASE', (value: unknown) => asText(value)?.toLowerCase());
  database.create_function('UCASE', (value: unknown) => asText(value)?.toUpperCase());
  database.create_function('LEFT', (value: unknown, length: number) => asText(value)?.slice(0, Math.max(0, length)));
  database.create_function('RIGHT', (value: unknown, length: number) => { const text = asText(value); return text == null ? null : text.slice(Math.max(0, text.length - Math.max(0, length))); });
  database.create_function('LENGTH', (value: unknown) => asText(value) == null ? null : new TextEncoder().encode(String(value)).length);
  database.create_function('LPAD', (value: unknown, length: number, fill: unknown) => pad(asText(value), length, asText(fill), true));
  database.create_function('RPAD', (value: unknown, length: number, fill: unknown) => pad(asText(value), length, asText(fill), false));
  database.create_function('REPEAT', (value: unknown, count: number) => asText(value)?.repeat(Math.max(0, count)));
  database.create_function('REVERSE', (value: unknown) => asText(value)?.split('').reverse().join(''));
  database.create_function('SUBSTRING', (value: unknown, position: number, length?: number) => { const text = asText(value); if (text == null || position < 1) return ''; const start = position - 1; return length === undefined ? text.slice(start) : text.slice(start, start + Math.max(0, length)); });
  database.create_function('INSERT_STR', (value: unknown, position: number, length: number, next: unknown) => { const text = asText(value); if (text == null || position < 1 || position > text.length) return text; const start = position - 1; return text.slice(0, start) + (asText(next) ?? '') + text.slice(start + Math.max(0, length)); });
}

function compat(query: string) { return query.replace(/\bINSERT\s*\(/gi, 'INSERT_STR('); }

function seed(database: SqlDatabase, rows = defaultRows) {
  database.run('DROP TABLE IF EXISTS tbl_person;');
  database.run('CREATE TABLE tbl_person (id INTEGER PRIMARY KEY, first_name TEXT, last_name TEXT, age INTEGER);');
  const statement = database.prepare('INSERT INTO tbl_person VALUES (?, ?, ?, ?);');
  rows.forEach(row => statement.run(row)); statement.free();
}

async function getEngine() { if (!SQL) SQL = await initSqlJs({ locateFile: () => wasmUrl }); return SQL; }

export async function initDatabase() {
  if (!db) { const engine = await getEngine(); db = new engine.Database(); addMySqlFunctions(db); seed(db); }
  return db;
}

export async function resetDefaultDatabase(database?: SqlDatabase) { seed(database ?? await initDatabase()); }

export function getTableData(_tableName = 'tbl_person') {
  if (!db) return { columns: personColumns, values: [] as unknown[][] };
  const result = db.exec('SELECT * FROM tbl_person ORDER BY id;')[0];
  return result ? { columns: result.columns, values: result.values } : { columns: personColumns, values: [] };
}

export function executeQuery(query: string) {
  if (!db) return { columns: [], values: [], error: 'Database is still loading. Try again in a moment.' };
  try { const result = db.exec(compat(query)); const first = result[0]; return { columns: first?.columns ?? [], values: first?.values ?? [], affectedRows: db.getRowsModified(), message: first ? undefined : `Statement completed. ${db.getRowsModified()} row(s) affected.` }; }
  catch (error: any) { return { columns: [], values: [], error: error.message as string }; }
}

export async function executeAgainstFreshDatabase(query: string, rows = defaultRows) {
  const engine = await getEngine(); const fresh = new engine.Database(); addMySqlFunctions(fresh); seed(fresh, rows);
  try { const result = fresh.exec(compat(query)); const table = fresh.exec('SELECT * FROM tbl_person ORDER BY id;')[0]; const first = result[0]; return { columns: first?.columns ?? [], values: first?.values ?? [], table: table?.values ?? [], error: undefined }; }
  catch (error: any) { return { columns: [], values: [], table: [], error: error.message as string }; }
  finally { fresh.close(); }
}
