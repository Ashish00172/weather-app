export const CONFIG = {
  API_BASE_URL: "https://api.openweathermap.org/data/2.5/weather",
  API_KEY: "1228516aa3aeccc2c2f194188ef3cab0",
  API_QUERY_PARAM: "q",
  API_KEY_PARAM: "appid",
  API_UNITS: "metric",
  API_LANG: "en",
  parseResponse(data) {
    return {
      location: data.name,
      description: data.weather?.[0]?.description ?? "Unknown",
      temperature: Math.round(data.main?.temp),
      feelsLike: Math.round(data.main?.feels_like),
      humidity: data.main?.humidity,
      wind: data.wind?.speed,
      icon: data.weather?.[0]?.icon ?? "01d",
    };
  },
};
