import React from "react";

function Analytics({ tasks }) {
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;

  return (
    <div className="page">
      <h1>📊 Analytics</h1>

      <div className="card">
        <h3>Total Tasks: {tasks.length}</h3>
        <h3>Completed: {completed}</h3>
        <h3>Pending: {pending}</h3>
      </div>
    </div>
  );
}

export default Analytics;