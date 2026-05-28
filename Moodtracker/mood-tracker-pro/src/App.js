import React, { useState, useEffect } from "react";
import MoodSelector from "./components/MoodSelector";
import MoodDisplay from "./components/MoodDisplay";
import MoodHistory from "./components/MoodHistory";
import "./App.css";

function App() {
  const [mood, setMood] = useState("😊");
  const [history, setHistory] = useState([]);

  // Load saved data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("moods"));
    if (saved) setHistory(saved);
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("moods", JSON.stringify(history));
  }, [history]);

  // Handle mood change
  const handleMoodChange = (newMood) => {
    const entry = {
      mood: newMood,
      time: new Date().toLocaleString()
    };

    setMood(newMood);
    setHistory([...history, entry]);
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className={`app ${mood}`}>
      <h1>🌈 Mood Tracker Pro</h1>

      <MoodDisplay mood={mood} />
      <MoodSelector onSelect={handleMoodChange} />
      <MoodHistory history={history} clearHistory={clearHistory} />
    </div>
  );
}

export default App;