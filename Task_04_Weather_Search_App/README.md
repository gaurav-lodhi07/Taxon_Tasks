# Task 04 – Public API Weather Search & Express App

## Features
- Enter a city name and click **Get Weather**.
- Finds the city using the Open-Meteo Geocoding API.
- Fetches current temperature, weather description, humidity and wind speed.
- Displays a clear **City Not Found** message for an unknown city.
- Responsive HTML/CSS interface.
- Express server serves the website locally.

## Weather API
This project uses the free Open-Meteo APIs:
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Current weather: `https://api.open-meteo.com/v1/forecast`

No API key is required for this project. The browser calls these public APIs directly using JavaScript `fetch()` and `async/await`.

## Run locally
1. Extract the ZIP file and open the folder in VS Code.
2. Install Node.js if it is not already installed.
3. Open a terminal in this folder and run:
   ```bash
   npm install
   ```
4. Start the Express server:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000`.
6. Search for a city such as Aligarh, Delhi or London.

## Deployment
- **Render:** Create a new Web Service from the GitHub repository. Use `npm install` as the build command and `npm start` as the start command.
- **Vercel:** Import the repository and deploy the static frontend. The Express server may need conversion to a Vercel Function for server-side routes; the weather lookup itself calls Open-Meteo directly.
- **GitHub Pages:** The `public` folder can be published as a static website. GitHub Pages serves static files only, so it does not run `server.js`; the weather feature still works because it calls Open-Meteo directly.

## Project structure
```text
Task_04_Weather_Search_App/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## Note
An internet connection is required to fetch city and weather information from Open-Meteo.
