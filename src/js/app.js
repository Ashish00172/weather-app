import { fetchWeather } from "./api.js";
import { renderWeather, setStatus } from "./ui.js";

const form = document.getElementById("searchForm");
const input = document.getElementById("cityInput");
const statusMessage = document.getElementById("statusMessage");
const weatherCard = document.getElementById("weatherCard");
const quickButtons = document.querySelectorAll("[data-quick]");

async function handleSearch(query) {
  const trimmed = query.trim();
  if (!trimmed) {
    setStatus(statusMessage, "Type a city name to search.");
    return;
  }

  setStatus(statusMessage, "Fetching latest conditions...");
  weatherCard.innerHTML = "";

  try {
    const weather = await fetchWeather(trimmed);
    renderWeather(weatherCard, weather);
    setStatus(statusMessage, "Updated just now.");
  } catch (error) {
    setStatus(statusMessage, error.message || "Something went wrong.");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleSearch(input.value);
});

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const city = button.dataset.quick;
    input.value = city;
    handleSearch(city);
  });
});
