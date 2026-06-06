import { CONFIG } from "./config.js";

export async function fetchWeather(query) {
  if (!CONFIG.API_BASE_URL || !CONFIG.API_KEY || CONFIG.API_KEY === "PASTE_YOUR_API_KEY") {
    throw new Error("Missing API key. Update src/js/config.js with your API key.");
  }

  const url = new URL(CONFIG.API_BASE_URL);
  url.searchParams.set(CONFIG.API_QUERY_PARAM, query);
  url.searchParams.set(CONFIG.API_KEY_PARAM, CONFIG.API_KEY);

  if (CONFIG.API_UNITS) {
    url.searchParams.set("units", CONFIG.API_UNITS);
  }

  if (CONFIG.API_LANG) {
    url.searchParams.set("lang", CONFIG.API_LANG);
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    const message = response.status === 404 ? "City not found." : "Could not fetch weather data.";
    throw new Error(message);
  }

  const data = await response.json();
  return CONFIG.parseResponse(data);
}
