import React from 'react';

function Dashboard() {
  return (
    <section className="content-section active">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your expense summary.</p>
      </div>
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon"><i className="fas fa-users"></i></div>
          <div className="stat-info"><h3 id="groups-count">0</h3><p>Groups</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><i className="fas fa-receipt"></i></div>
          <div className="stat-info"><h3 id="expenses-count">0</h3><p>Expenses</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><i className="fas fa-hand-holding-usd"></i></div>
          <div className="stat-info"><h3 id="owed-amount">₹0</h3><p>You Owe</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><i className="fas fa-money-check"></i></div>
          <div className="stat-info"><h3 id="owed-to-you">₹0</h3><p>Owed to You</p></div>
        </div>
      </div>
      <div className="chart-container">
        <div className="card">
          <h2>Expense Distribution</h2>
          <canvas id="expense-chart"></canvas>
        </div>
        <div className="card">
          <h2>Recent Settlements</h2>
          <div id="recent-settlements"></div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;