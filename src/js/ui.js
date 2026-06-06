export function setStatus(element, message, tone = "info") {
  element.textContent = message;
  element.dataset.tone = tone;
}

export function renderWeather(container, weather) {
  container.innerHTML = `
    <article class="card__tile">
      <div class="tile__title">Location</div>
      <div class="tile__value">${weather.location}</div>
      <div class="tile__note">${weather.description}</div>
    </article>
    <article class="card__tile">
      <div class="tile__title">Temperature</div>
      <div class="tile__value">${weather.temperature}°</div>
      <div class="tile__note">Feels like ${weather.feelsLike}°</div>
    </article>
    <article class="card__tile">
      <div class="tile__title">Humidity</div>
      <div class="tile__value">${weather.humidity}%</div>
      <div class="tile__note">Comfort</div>
    </article>
    <article class="card__tile">
      <div class="tile__title">Wind</div>
      <div class="tile__value">${weather.wind}</div>
      <div class="tile__note">m/s</div>
    </article>
  `;
}
