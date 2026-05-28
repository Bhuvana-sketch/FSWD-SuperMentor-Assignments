import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import "./App.css";

const API_KEY = "c9b3f3cfc6402c952bbafd529c26700e"; 

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bg, setBg] = useState("default.jpg");

  // 📍 Auto fetch weather using location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => {
        setError("Location permission denied");
      }
    );
  }, []);

  // 🌍 Fetch weather using coordinates
  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("Failed to fetch location weather");

      const data = await res.json();
      setWeather(data);

      updateBackground(data.weather[0].main);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  // 🔍 Fetch weather by city name
  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);

      updateBackground(data.weather[0].main);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  // 🎨 Change background based on weather
  const updateBackground = (condition) => {
    if (condition === "Rain") setBg("rain.jpg");
    else if (condition === "Clear") setBg("clear.jpg");
    else if (condition === "Clouds") setBg("cloudy.jpg");
    else if (condition === "Snow") setBg("snow.jpg");
    else setBg("default.jpg");
  };

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(/${bg})`,
        backgroundSize: "cover",
        minHeight: "100vh",
      }}
    >
      <h1>🌦️ Weather Dashboard</h1>

      <SearchBar onSearch={fetchWeather} />

      {loading && <Loader />}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;