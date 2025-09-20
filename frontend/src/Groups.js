import React from 'react';

function Groups({ active }) {
  return (
    <section className={`content-section${active ? ' active' : ''}`}>
      <div className="page-header">
        <h1>Your Groups</h1>
        <p>Create and manage your expense groups</p>
      </div>
      <div className="card">
        <h2>Create New Group</h2>
        <div className="input-group">
          <i className="fas fa-tag"></i>
          <input type="text" id="group-name" placeholder="Group Name" />
        </div>
        <button id="create-group" className="btn-primary">
          <i className="fas fa-plus"></i>
          Create Group
        </button>
      </div>
      <div className="card">
        <h2>Your Groups</h2>
        <div id="groups-list" className="groups-container"></div>
      </div>
    </section>
  );
}

export default Groups;