const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const statusText = document.getElementById("status");
const weatherCard = document.getElementById("weather-card");

const weatherCodes = {
  0: ["Clear sky", "☀️"],
  1: ["Mainly clear", "🌤️"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Depositing rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"],
  53: ["Moderate drizzle", "🌦️"],
  55: ["Dense drizzle", "🌧️"],
  56: ["Light freezing drizzle", "🌧️"],
  57: ["Dense freezing drizzle", "🌧️"],
  61: ["Slight rain", "🌦️"],
  63: ["Moderate rain", "🌧️"],
  65: ["Heavy rain", "🌧️"],
  66: ["Light freezing rain", "🌧️"],
  67: ["Heavy freezing rain", "🌧️"],
  71: ["Slight snowfall", "🌨️"],
  73: ["Moderate snowfall", "🌨️"],
  75: ["Heavy snowfall", "❄️"],
  77: ["Snow grains", "❄️"],
  80: ["Slight rain showers", "🌦️"],
  81: ["Moderate rain showers", "🌧️"],
  82: ["Violent rain showers", "⛈️"],
  85: ["Slight snow showers", "🌨️"],
  86: ["Heavy snow showers", "❄️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm with hail", "⛈️"],
  99: ["Thunderstorm with heavy hail", "⛈️"]
};

function showError(message) {
  statusText.textContent = message;
  statusText.classList.add("error");
  weatherCard.hidden = true;
}

function formatUpdatedTime(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

async function getWeather(city) {
  const geoUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
  geoUrl.search = new URLSearchParams({
    name: city,
    count: "1",
    language: "en",
    format: "json"
  });

  const geoResponse = await fetch(geoUrl);
  if (!geoResponse.ok) throw new Error("Unable to search for the city. Please try again.");
  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("City Not Found. Please check the spelling and try another city.");
  }

  const place = geoData.results[0];
  const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weatherUrl.search = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
    timezone: "auto"
  });

  const weatherResponse = await fetch(weatherUrl);
  if (!weatherResponse.ok) throw new Error("Weather data is temporarily unavailable. Please try again.");
  const weatherData = await weatherResponse.json();

  return { place, current: weatherData.current };
}

function displayWeather(data) {
  const { place, current } = data;
  const [description, icon] = weatherCodes[current.weather_code] || ["Weather information unavailable", "🌍"];
  const location = [place.name, place.admin1, place.country].filter(Boolean).join(", ");

  document.getElementById("place-name").textContent = location;
  document.getElementById("weather-description").textContent = description;
  document.getElementById("weather-icon").textContent = icon;
  document.getElementById("temperature").textContent = `${Math.round(current.temperature_2m)}°C`;
  document.getElementById("feels-like").textContent = `Feels like ${Math.round(current.apparent_temperature)}°C`;
  document.getElementById("humidity").textContent = `${current.relative_humidity_2m}%`;
  document.getElementById("wind").textContent = `${current.wind_speed_10m} km/h`;
  document.getElementById("updated").textContent = formatUpdatedTime(current.time);

  weatherCard.hidden = false;
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    showError("Please enter a city name.");
    cityInput.focus();
    return;
  }

  statusText.classList.remove("error");
  statusText.textContent = "Loading weather...";
  weatherCard.hidden = true;
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";

  try {
    const data = await getWeather(city);
    displayWeather(data);
    statusText.textContent = "Weather information loaded successfully.";
  } catch (error) {
    showError(error.message || "Something went wrong. Please try again.");
  } finally {
    searchButton.disabled = false;
    searchButton.textContent = "Get Weather";
  }
});
