# Task 02 – Student / Profile Directory (JSON File Storage)

## Features
- Displays student names from a local `students.json` file.
- `GET /api/students` returns all students.
- `POST /api/students` adds a new student to the JSON file.
- Frontend uses JavaScript `fetch()` to load and add students.
- The directory updates dynamically without refreshing the page.

## Run locally
1. Extract this ZIP and open the folder in VS Code.
2. Open a terminal in the project folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the Express server:
   ```bash
   npm start
   ```
5. Visit `http://localhost:3000`.

Add a name using the form. The new record is saved in `students.json`, so it remains after the server restarts.

## API endpoints

### GET /api/students
Returns the array of student records.

### POST /api/students
Send JSON such as:
```json
{ "name": "Neha Sharma" }
```

## Project structure
```text
Task_02_Student_Directory/
├── package.json
├── server.js
├── students.json
├── README.md
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

Storage is intentionally a local JSON file; no database is used.
