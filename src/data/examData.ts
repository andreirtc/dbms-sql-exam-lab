export interface Lesson {
  id: string;
  title: string;
  moduleNumber: number;
  description: string;
  explanation: string;
  syntax: string;
  breakdown: { part: string; description: string }[];
  exampleTable: { columns: string[]; rows: any[][] };
  exampleQuery: string;
  exampleResult: { columns: string[]; rows: any[][] };
  guidedPractice: {
    question: string;
    hint: string;
    expectedQuery: string;
  };
}

export interface SqlFunction {
  name: string;
  category: string;
  syntax: string;
  explanation: string;
  parameters: { name: string; description: string }[];
  example: string;
  expectedOutput: string;
  dbExample: string;
  commonMistakes: string;
  memoryTrick: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

export interface PracticeQuestion {
  id: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE' | 'FUNCTION';
  table: string;
  schema: { columns: string[]; rows: any[][] };
  question: string;
  expectedQuery: string;
  hint: string;
}

export interface MockExam {
  id: string;
  title: string;
  table: string;
  schema: { columns: string[]; rows: any[][] };
  questions: {
    id: number;
    prompt: string;
    type: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE' | 'FUNCTION';
    expectedQuery: string;
  }[];
}

export const sqlFunctionsList: SqlFunction[] = [
  // Combining strings
  {
    name: 'CONCAT',
    category: 'Combining Strings',
    syntax: 'CONCAT(str1, str2, ...)',
    explanation: 'Combines multiple strings into a single string. If any argument is NULL, the result is NULL.',
    parameters: [{ name: 'str1, str2, ...', description: 'Strings to be joined together.' }],
    example: "CONCAT('Hello', ' ', 'World')",
    expectedOutput: "'Hello World'",
    dbExample: "SELECT CONCAT(first_name, ' ', last_name) FROM tbl_person;",
    commonMistakes: 'Forgetting that adding NULL anywhere in CONCAT turns the entire result into NULL.',
    memoryTrick: 'Think of "CONCATenating train cars" linked together.'
  },
  {
    name: 'CONCAT_WS',
    category: 'Combining Strings',
    syntax: 'CONCAT_WS(separator, str1, str2, ...)',
    explanation: 'Combines multiple strings using a specified separator between each string.',
    parameters: [
      { name: 'separator', description: 'The string used to separate each value.' },
      { name: 'str1, str2, ...', description: 'Strings to be joined.' }
    ],
    example: "CONCAT_WS('-', '2024', '12', '05')",
    expectedOutput: "'2024-12-05'",
    dbExample: "SELECT CONCAT_WS(', ', last_name, first_name) FROM tbl_person;",
    commonMistakes: 'Putting the separator at the end or putting strings first by mistake.',
    memoryTrick: 'WS stands for "With Separator".'
  },

  // Changing text
  {
    name: 'LCASE',
    category: 'Changing Text',
    syntax: 'LCASE(str)',
    explanation: 'Converts all letters in a string to lowercase. Equivalent to LOWER().',
    parameters: [{ name: 'str', description: 'The string to convert.' }],
    example: "LCASE('SQL Exam')",
    expectedOutput: "'sql exam'",
    dbExample: "SELECT LCASE(first_name) FROM tbl_person;",
    commonMistakes: 'Expecting it to modify the database table permanently (it only returns a modified view in the result).',
    memoryTrick: 'LCASE = Lower CASE.'
  },
  {
    name: 'UCASE',
    category: 'Changing Text',
    syntax: 'UCASE(str)',
    explanation: 'Converts all letters in a string to uppercase. Equivalent to UPPER().',
    parameters: [{ name: 'str', description: 'The string to convert.' }],
    example: "UCASE('database')",
    expectedOutput: "'DATABASE'",
    dbExample: "SELECT UCASE(last_name) FROM tbl_person;",
    commonMistakes: 'Using lowercase function names when strict syntax is required (though MySQL is case-insensitive for function names).',
    memoryTrick: 'UCASE = Upper CASE.'
  },
  {
    name: 'REVERSE',
    category: 'Changing Text',
    syntax: 'REVERSE(str)',
    explanation: 'Reverses the characters in a string.',
    parameters: [{ name: 'str', description: 'The string to reverse.' }],
    example: "REVERSE('ABCD')",
    expectedOutput: "'DCBA'",
    dbExample: "SELECT REVERSE(first_name) FROM tbl_person;",
    commonMistakes: 'Confusing string reversal with sorting in reverse order (ORDER BY DESC).',
    memoryTrick: 'Think of looking at a word in a mirror backwards.'
  },

  // Extracting text
  {
    name: 'LEFT',
    category: 'Extracting Text',
    syntax: 'LEFT(str, len)',
    explanation: 'Extracts a specified number of characters from the left side of a string.',
    parameters: [
      { name: 'str', description: 'The source string.' },
      { name: 'len', description: 'Number of characters to extract.' }
    ],
    example: "LEFT('Computer', 4)",
    expectedOutput: "'Comp'",
    dbExample: "SELECT LEFT(first_name, 2) FROM tbl_person;",
    commonMistakes: 'Forgetting the length parameter (LEFT requires both string and length).',
    memoryTrick: 'Take items starting from the LEFT hand side.'
  },
  {
    name: 'RIGHT',
    category: 'Extracting Text',
    syntax: 'RIGHT(str, len)',
    explanation: 'Extracts a specified number of characters from the right side of a string.',
    parameters: [
      { name: 'str', description: 'The source string.' },
      { name: 'len', description: 'Number of characters to extract.' }
    ],
    example: "RIGHT('Database', 4)",
    expectedOutput: "'base'",
    dbExample: "SELECT RIGHT(last_name, 3) FROM tbl_person;",
    commonMistakes: 'Counting from left to right instead of taking characters off the right tail.',
    memoryTrick: 'Take items starting from the RIGHT hand side.'
  },
  {
    name: 'SUBSTRING',
    category: 'Extracting Text',
    syntax: 'SUBSTRING(str, pos, len)',
    explanation: 'Extracts a substring from a string starting at a given position for a given length.',
    parameters: [
      { name: 'str', description: 'The source string.' },
      { name: 'pos', description: 'Starting position (MySQL starts at 1).' },
      { name: 'len', description: 'Optional length of characters to extract.' }
    ],
    example: "SUBSTRING('ExamSQL', 4, 3)",
    expectedOutput: "'mSQ'",
    dbExample: "SELECT SUBSTRING(first_name, 1, 3) FROM tbl_person;",
    commonMistakes: 'Treating the third argument as an ending position instead of length. Confusing zero-based indices (MySQL positions start at 1).',
    memoryTrick: 'SUBSTRING(string, START position, HOW MANY characters).'
  },

  // Measuring text
  {
    name: 'LENGTH',
    category: 'Measuring Text',
    syntax: 'LENGTH(str)',
    explanation: 'Returns the length of a string in bytes.',
    parameters: [{ name: 'str', description: 'The string to measure.' }],
    example: "LENGTH('SQL')",
    expectedOutput: '3',
    dbExample: "SELECT first_name, LENGTH(first_name) FROM tbl_person;",
    commonMistakes: 'Confusing byte length with character count (for multi-byte UTF-8 characters, LENGTH can exceed character count).',
    memoryTrick: 'How many bytes long is it?'
  },

  // Adding characters
  {
    name: 'LPAD',
    category: 'Adding Characters',
    syntax: 'LPAD(str, len, padstr)',
    explanation: 'Pads the left side of a string with another string until it reaches a specified length.',
    parameters: [
      { name: 'str', description: 'The original string.' },
      { name: 'len', description: 'Total desired length.' },
      { name: 'padstr', description: 'The padding string.' }
    ],
    example: "LPAD('5', 3, '0')",
    expectedOutput: "'005'",
    dbExample: "SELECT LPAD(id, 4, '0') FROM tbl_person;",
    commonMistakes: 'Providing a target length shorter than the original string (which truncates the string).',
    memoryTrick: 'Pad on the Left.'
  },
  {
    name: 'RPAD',
    category: 'Adding Characters',
    syntax: 'RPAD(str, len, padstr)',
    explanation: 'Pads the right side of a string with another string until it reaches a specified length.',
    parameters: [
      { name: 'str', description: 'The original string.' },
      { name: 'len', description: 'Total desired length.' },
      { name: 'padstr', description: 'The padding string.' }
    ],
    example: "RPAD('Hi', 5, '!')",
    expectedOutput: "'Hi!!!'",
    dbExample: "SELECT RPAD(first_name, 10, ' ') FROM tbl_person;",
    commonMistakes: 'Forgetting quotes around the padding character.',
    memoryTrick: 'Pad on the Right.'
  },
  {
    name: 'REPEAT',
    category: 'Adding Characters',
    syntax: 'REPEAT(str, count)',
    explanation: 'Repeats a string a specified number of times.',
    parameters: [
      { name: 'str', description: 'String to repeat.' },
      { name: 'count', description: 'Number of times to repeat.' }
    ],
    example: "REPEAT('Ab', 3)",
    expectedOutput: "'AbAbAb'",
    dbExample: "SELECT REPEAT('*', 5) FROM tbl_person;",
    commonMistakes: 'Passing a negative count or 0 expecting infinite repetition.',
    memoryTrick: 'Copy and paste repeatedly.'
  },

  // Removing spaces
  {
    name: 'LTRIM',
    category: 'Removing Spaces',
    syntax: 'LTRIM(str)',
    explanation: 'Removes leading spaces from the left side of a string.',
    parameters: [{ name: 'str', description: 'String with leading spaces.' }],
    example: "LTRIM('   SQL')",
    expectedOutput: "'SQL'",
    dbExample: "SELECT LTRIM(first_name) FROM tbl_person;",
    commonMistakes: 'Expecting it to remove trailing spaces as well.',
    memoryTrick: 'Left TRIM removes spaces on the left.'
  },
  {
    name: 'RTRIM',
    category: 'Removing Spaces',
    syntax: 'RTRIM(str)',
    explanation: 'Removes trailing spaces from the right side of a string.',
    parameters: [{ name: 'str', description: 'String with trailing spaces.' }],
    example: "RTRIM('SQL   ')",
    expectedOutput: "'SQL'",
    dbExample: "SELECT RTRIM(last_name) FROM tbl_person;",
    commonMistakes: 'Expecting it to remove leading spaces.',
    memoryTrick: 'Right TRIM removes spaces on the right.'
  },
  {
    name: 'TRIM',
    category: 'Removing Spaces',
    syntax: 'TRIM(str)',
    explanation: 'Removes both leading and trailing spaces from a string.',
    parameters: [{ name: 'str', description: 'String with surrounding spaces.' }],
    example: "TRIM('  SQL Exam  ')",
    expectedOutput: "'SQL Exam'",
    dbExample: "SELECT TRIM(first_name) FROM tbl_person;",
    commonMistakes: 'Trying to remove spaces in the middle of a string with TRIM.',
    memoryTrick: 'Trims off all excess fat (spaces) from both ends.'
  },

  // Replacing text
  {
    name: 'REPLACE',
    category: 'Replacing Text',
    syntax: 'REPLACE(str, from_str, to_str)',
    explanation: 'Replaces all occurrences of a substring within a string with a new substring.',
    parameters: [
      { name: 'str', description: 'Source string.' },
      { name: 'from_str', description: 'Substring to find.' },
      { name: 'to_str', description: 'Substring to replace with.' }
    ],
    example: "REPLACE('www.sql.com', 'sql', 'dbms')",
    expectedOutput: "'www.dbms.com'",
    dbExample: "SELECT REPLACE(last_name, 'Cruz', 'Santos') FROM tbl_person;",
    commonMistakes: 'Mixing up the order of search and replacement arguments.',
    memoryTrick: 'Find "from", replace with "to".'
  },
  {
    name: 'INSERT',
    category: 'Replacing Text',
    syntax: 'INSERT(str, pos, len, newstr)',
    explanation: 'Replaces a substring starting at a given position with a new string for a given length. Note: This is a string function, NOT the SQL INSERT statement.',
    parameters: [
      { name: 'str', description: 'Source string.' },
      { name: 'pos', description: 'Position to start replacement.' },
      { name: 'len', description: 'Number of characters to delete from pos.' },
      { name: 'newstr', description: 'String to insert.' }
    ],
    example: "INSERT('Quadratic', 3, 4, 'What')",
    expectedOutput: "'QuWhattic'",
    dbExample: "SELECT INSERT(first_name, 2, 1, 'X') FROM tbl_person;",
    commonMistakes: 'Confusing the string function INSERT() with the table record insertion statement INSERT INTO.',
    memoryTrick: 'String INSERT replaces a slice of characters inside a word.'
  }
];

export const flashcardsList: Flashcard[] = [
  {
    id: 'f1',
    front: 'What SQL statement is used to retrieve data from a table?',
    back: 'SELECT *\nFROM table_name\nWHERE condition;',
    category: 'SELECT'
  },
  {
    id: 'f2',
    front: 'What SQL statement is used to add new records to a table?',
    back: 'INSERT INTO table_name\nVALUES (val1, val2, val3);',
    category: 'INSERT'
  },
  {
    id: 'f3',
    front: 'What SQL statement is used to modify existing records?',
    back: 'UPDATE table_name\nSET col1 = val1\nWHERE condition;',
    category: 'UPDATE'
  },
  {
    id: 'f4',
    front: 'What SQL statement is used to remove records from a table?',
    back: 'DELETE FROM table_name\nWHERE condition;',
    category: 'DELETE'
  },
  {
    id: 'f5',
    front: 'What happens if you run an UPDATE or DELETE statement without a WHERE clause?',
    back: 'It affects ALL rows in the table! (Updates every record or deletes all records).',
    category: 'Safety'
  },
  {
    id: 'f6',
    front: 'What does the string function INSERT(str, pos, len, newstr) do?',
    back: 'It replaces len characters starting at pos in str with newstr. (Note: It is a string function, not the INSERT INTO statement).',
    category: 'Functions'
  },
  {
    id: 'f7',
    front: 'What is the correct syntax for SUBSTRING in MySQL?',
    back: 'SUBSTRING(str, pos, len)\nNote: MySQL positions start at 1, and the 3rd argument is length, not ending position.',
    category: 'Functions'
  },
  {
    id: 'f8',
    front: 'Is indentation mandatory for SQL execution?',
    back: 'No! SQL execution ignores indentation, line breaks, and extra spaces outside string literals. However, clean indentation is vital for handwritten exams so your professor can grade it easily.',
    category: 'Written Exam'
  },
  {
    id: 'f9',
    front: 'What is the difference between LCASE() and UCASE()?',
    back: 'LCASE() converts text to lowercase (equivalent to LOWER()), while UCASE() converts text to uppercase (equivalent to UPPER()).',
    category: 'Functions'
  },
  {
    id: 'f10',
    front: 'What operator is used for inequality in MySQL?',
    back: 'Both != and <> can be used for "not equal to".',
    category: 'WHERE'
  }
];

export const practiceQuestionsList: PracticeQuestion[] = [
  {
    id: 'p1',
    difficulty: 'Beginner',
    type: 'SELECT',
    table: 'tbl_person',
    schema: {
      columns: ['id', 'first_name', 'last_name', 'age'],
      rows: [
        [1, 'Maria', 'Santos', 22],
        [2, 'Juan', 'Reyes', 20],
        [3, 'Ana', 'Cruz', 25]
      ]
    },
    question: 'Write a query to display all records from tbl_person where age is greater than 20.',
    expectedQuery: "SELECT * FROM tbl_person WHERE age > 20;",
    hint: 'Use SELECT *, FROM tbl_person, and WHERE age > 20.'
  },
  {
    id: 'p2',
    difficulty: 'Beginner',
    type: 'INSERT',
    table: 'tbl_person',
    schema: {
      columns: ['id', 'first_name', 'last_name', 'age'],
      rows: [
        [1, 'Maria', 'Santos', 22],
        [2, 'Juan', 'Reyes', 20]
      ]
    },
    question: 'Write a query to insert a new person into tbl_person with id 3, first name \'Ana\', last name \'Cruz\', and age 25.',
    expectedQuery: "INSERT INTO tbl_person VALUES (3, 'Ana', 'Cruz', 25);",
    hint: 'Remember that INSERT ... VALUES does not use a WHERE clause.'
  },
  {
    id: 'p3',
    difficulty: 'Intermediate',
    type: 'UPDATE',
    table: 'tbl_person',
    schema: {
      columns: ['id', 'first_name', 'last_name', 'age'],
      rows: [
        [1, 'Maria', 'Santos', 22],
        [2, 'Juan', 'Reyes', 20]
      ]
    },
    question: 'Write a query to update the last name of the person with id 2 to \'Santos-Reyes\'.',
    expectedQuery: "UPDATE tbl_person SET last_name = 'Santos-Reyes' WHERE id = 2;",
    hint: 'Use UPDATE table_name SET column = value WHERE condition;'
  },
  {
    id: 'p4',
    difficulty: 'Intermediate',
    type: 'DELETE',
    table: 'tbl_person',
    schema: {
      columns: ['id', 'first_name', 'last_name', 'age'],
      rows: [
        [1, 'Maria', 'Santos', 22],
        [2, 'Juan', 'Reyes', 20]
      ]
    },
    question: 'Write a query to delete the record from tbl_person where id is 1.',
    expectedQuery: "DELETE FROM tbl_person WHERE id = 1;",
    hint: 'Use DELETE FROM table_name WHERE condition;'
  },
  {
    id: 'p5',
    difficulty: 'Advanced',
    type: 'FUNCTION',
    table: 'tbl_person',
    schema: {
      columns: ['id', 'first_name', 'last_name', 'age'],
      rows: [
        [1, 'Maria', 'Santos', 22],
        [2, 'Juan', 'Reyes', 20]
      ]
    },
    question: 'Write a query to display the first and last names of persons combined with a space in between (using CONCAT) for the person with id 2.',
    expectedQuery: "SELECT CONCAT(first_name, ' ', last_name) FROM tbl_person WHERE id = 2;",
    hint: 'Use SELECT CONCAT(first_name, \' \', last_name) FROM tbl_person WHERE id = 2;'
  }
];

export const mockExamsList: MockExam[] = [
  {
    id: 'exam-1',
    title: 'DBMS SQL Examination Simulation #1 (Professor Guidelines)',
    table: 'tbl_person',
    schema: {
      columns: ['id', 'first_name', 'last_name', 'age'],
      rows: [
        [1, 'Maria', 'Santos', 22],
        [2, 'Juan', 'Reyes', 20],
        [3, 'Ana', 'Cruz', 25],
        [4, 'Pedro', 'Dela Cruz', 19],
        [5, 'Jose', 'Rizal', 30]
      ]
    },
    questions: [
      {
        id: 1,
        prompt: 'Display all records belonging to the person whose ID is 2.',
        type: 'SELECT',
        expectedQuery: "SELECT * FROM tbl_person WHERE id = 2;"
      },
      {
        id: 2,
        prompt: 'Insert a new person into the table with id 6, first name \'Clara\', last name \'Lim\', and age 21.',
        type: 'INSERT',
        expectedQuery: "INSERT INTO tbl_person VALUES (6, 'Clara', 'Lim', 21);"
      },
      {
        id: 3,
        prompt: 'Change the age of the person whose ID is 3 to 26.',
        type: 'UPDATE',
        expectedQuery: "UPDATE tbl_person SET age = 26 WHERE id = 3;"
      },
      {
        id: 4,
        prompt: 'Delete the record of the person whose ID is 4.',
        type: 'DELETE',
        expectedQuery: "DELETE FROM tbl_person WHERE id = 4;"
      },
      {
        id: 5,
        prompt: 'Display the first and last names combined into one result using CONCAT() for id 5.',
        type: 'FUNCTION',
        expectedQuery: "SELECT CONCAT(first_name, ' ', last_name) FROM tbl_person WHERE id = 5;"
      }
    ]
  },
  {
    id: 'exam-2',
    title: 'DBMS SQL Examination Simulation #2 (Advanced Conditionals & String Functions)',
    table: 'tbl_person',
    schema: {
      columns: ['id', 'first_name', 'last_name', 'age'],
      rows: [
        [1, 'Maria', 'Santos', 22],
        [2, 'Juan', 'Reyes', 20],
        [3, 'Ana', 'Cruz', 25],
        [4, 'Pedro', 'Dela Cruz', 19],
        [5, 'Jose', 'Rizal', 30]
      ]
    },
    questions: [
      {
        id: 1,
        prompt: 'Select all columns for persons whose age is greater than or equal to 22.',
        type: 'SELECT',
        expectedQuery: "SELECT * FROM tbl_person WHERE age >= 22;"
      },
      {
        id: 2,
        prompt: 'Display the uppercase version of all last names from tbl_person.',
        type: 'FUNCTION',
        expectedQuery: "SELECT UCASE(last_name) FROM tbl_person;"
      },
      {
        id: 3,
        prompt: 'Update the last name of id 1 to \'Santos-Tan\'.',
        type: 'UPDATE',
        expectedQuery: "UPDATE tbl_person SET last_name = 'Santos-Tan' WHERE id = 1;"
      },
      {
        id: 4,
        prompt: 'Insert a new person with id 7, first name \'Mark\', last name \'Zates\', and age 24.',
        type: 'INSERT',
        expectedQuery: "INSERT INTO tbl_person VALUES (7, 'Mark', 'Zates', 24);"
      },
      {
        id: 5,
        prompt: 'Delete the record where age is less than 20.',
        type: 'DELETE',
        expectedQuery: "DELETE FROM tbl_person WHERE age < 20;"
      }
    ]
  }
];
