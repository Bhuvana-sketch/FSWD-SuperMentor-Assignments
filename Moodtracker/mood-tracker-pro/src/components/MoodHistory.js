import React from "react";

function MoodHistory({ history, clearHistory }) {

  const getMostFrequentMood = () => {
    const count = {};

    history.forEach((item) => {
      count[item.mood] = (count[item.mood] || 0) + 1;
    });

    let maxMood = null;
    let maxCount = 0;

    for (let m in count) {
      if (count[m] > maxCount) {
        maxCount = count[m];
        maxMood = m;
      }
    }

    return maxMood;
  };

  return (
    <div className="card">
      <h3>Mood History</h3>

      {history.map((item, i) => (
        <div key={i}>
          <span>{item.mood}</span> - <small>{item.time}</small>
        </div>
      ))}

      {history.length > 0 && (
        <p>Most Frequent Mood: {getMostFrequentMood()}</p>
      )}

      <button onClick={clearHistory}>Clear History</button>
    </div>
  );
}

export default MoodHistory;