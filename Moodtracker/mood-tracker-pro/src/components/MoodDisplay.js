import React from "react";

function MoodDisplay({ mood }) {
  const getMessage = () => {
    switch (mood) {
      case "😊": return "You're feeling awesome!";
      case "😢": return "Stay strong 💙";
      case "😡": return "Take a deep breath 😌";
      case "😴": return "Get some rest 💤";
      case "😍": return "Feeling loved 💖";
      default: return "";
    }
  };

  return (
    <div className="card">
      <h2>{mood}</h2>
      <p>{getMessage()}</p>
    </div>
  );
}

export default MoodDisplay;