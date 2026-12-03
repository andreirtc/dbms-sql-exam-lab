# DBMS SQL Exam Lab

A browser-based study environment for a one-table MySQL-style SQL examination. It teaches and practises `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `WHERE` conditions, and the 17 string functions in the syllabus—without introducing JOINs or other advanced topics.

## Start locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

## What is included

- Guided SQL lessons, visual table examples, and WHERE matching practice.
- A local SQL playground with resettable `tbl_person` data, query history, errors, results, and table state.
- MySQL-style string function practice, including the distinct string `INSERT(str, pos, len, newstr)` function.
- Semantic practice and mock-exam grading: answers are evaluated by their actual returned data or resulting table state, not by whitespace or capitalization.
- Written-answer practice with paper-like lines, timer, separate SQL and presentation feedback, flashcards, progress tracking, and a locally stored theme preference.

## Database engine

The app runs SQL.js fully in the browser. It bundles the WebAssembly database engine with the production build and needs neither an API key nor a database server. A small compatibility layer implements the MySQL function names taught in class and maps the MySQL string `INSERT()` function separately from `INSERT INTO` statements.

## Check the production build

```bash
npm run build
```
