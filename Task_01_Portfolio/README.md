# Task 01 – Simple Portfolio with Express Message Handler

## Features
- One-page personal portfolio with Header, About Me, Skills and Contact sections.
- Responsive layout using CSS Flexbox.
- Express.js server with a `POST /send-message` endpoint.
- Contact form sends JSON using JavaScript `fetch()`.
- Server validates the fields, logs the message and responds with `Message Received!`.

## Requirements
- Node.js and npm installed.

## Run locally
1. Extract the ZIP file.
2. Open this folder in VS Code.
3. Open a terminal in this folder.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the server:
   ```bash
   npm start
   ```
6. Open `http://localhost:3000` in your browser.
7. Fill in the contact form and click **Send Message**. Check the terminal for the submitted message.

## Project structure
```text
Task_01_Portfolio/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

Note: This learning project logs messages to the server console. It does not store them in a database or send email.
