import React from "react";

function Home({ tasks }) {
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;

  return (
    <div className="dashboard">
      <h1>📊 Dashboard</h1>

      <div className="stats">
        <div className="stat-card">
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card green">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card orange">
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>
      </div>
    </div>
  );
}

export default Home;