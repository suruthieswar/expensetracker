import React, { useState } from 'react';
import Dashboard from './Dashboard';
import Groups from './Groups';
import Expenses from './Expenses';
import Settlements from './Settlements';
import './style.css';

function App() {
  const [section, setSection] = useState('dashboard');

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <i className="fas fa-receipt"></i>
          <h2>SplitFair</h2>
        </div>
        <div className="user-profile">
          <div className="avatar">
            <i className="fas fa-user"></i>
          </div>
          <h3 id="user-name">User Name</h3>
          <p id="user-email">user@example.com</p>
        </div>
        <nav className="sidebar-nav">
          <button
            className={`nav-item ${section === 'dashboard' ? 'active' : ''}`}
            onClick={() => setSection('dashboard')}
            type="button"
          >
            <i className="fas fa-home"></i>
            <span>Dashboard</span>
          </button>
          <button
            className={`nav-item ${section === 'groups' ? 'active' : ''}`}
            onClick={() => setSection('groups')}
            type="button"
          >
            <i className="fas fa-users"></i>
            <span>Groups</span>
          </button>
          <button
            className={`nav-item ${section === 'expenses' ? 'active' : ''}`}
            onClick={() => setSection('expenses')}
            type="button"
          >
            <i className="fas fa-money-bill-wave"></i>
            <span>Expenses</span>
          </button>
          <button
            className={`nav-item ${section === 'settlements' ? 'active' : ''}`}
            onClick={() => setSection('settlements')}
            type="button"
          >
            <i className="fas fa-hand-holding-usd"></i>
            <span>Settlements</span>
          </button>
        </nav>
        <button id="logout-btn" className="btn-logout" type="button">
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </div>
      {/* Main Content */}
      <div className="main-content">
        <Dashboard active={section === 'dashboard'} />
        <Groups active={section === 'groups'} />
        <Expenses active={section === 'expenses'} />
        <Settlements active={section === 'settlements'} />
      </div>
    </div>
  );
}

export default App;