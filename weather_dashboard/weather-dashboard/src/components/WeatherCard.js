import React from "react";

function WeatherCard({ data }) {
  return (
    <div className="card">
      <h2>{data.name}</h2>
      <p>🌡️ {data.main.temp} °C</p>
      <p>☁️ {data.weather[0].main}</p>
      <p>💧 Humidity: {data.main.humidity}%</p>
      <p>🌬️ Wind: {data.wind.speed} m/s</p>
    </div>
  );
}

export default WeatherCard;