import React from "react";

const moods = ["😊", "😢", "😡", "😴", "😍"];

function MoodSelector({ onSelect }) {
  return (
    <div className="card">
      <h3>Select Your Mood</h3>

      {moods.map((m, index) => (
        <button key={index} onClick={() => onSelect(m)}>
          {m}
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;