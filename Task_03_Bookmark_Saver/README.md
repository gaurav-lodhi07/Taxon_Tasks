# Task 03 – Simple Web Bookmark Saver (CRUD)

## Features
- Add a website title and URL.
- View saved bookmark cards with clickable links.
- Delete a saved bookmark.
- Mark or unmark a bookmark as Favorite.
- Express.js API with JavaScript Fetch API.
- Responsive layout for desktop and mobile.

## Run locally
1. Extract the ZIP and open this folder in VS Code.
2. Open a terminal in this folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000` in a browser.
6. Add a title and URL, then use the Favorite and Delete buttons.

## API endpoints
- `GET /api/bookmarks` – list all bookmarks.
- `POST /api/bookmarks` – add a bookmark. JSON body: `{ "title": "Example", "url": "https://example.com" }`
- `DELETE /api/bookmarks/:id` – delete a bookmark.
- `PATCH /api/bookmarks/:id/favorite` – toggle favorite status.

## Project structure
```text
Task_03_Bookmark_Saver/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

Note: As required for this basic task, bookmarks are kept in a backend JavaScript array. They reset when the Node.js server restarts; no database or permanent file storage is used.
