import React from 'react';

function Settlements() {
  return (
    <section className={`content-section${active ? ' active' : ''}`}>
      <div className="page-header">
        <h1>Settlements</h1>
        <p>View and manage your balances</p>
      </div>
      <div className="card">
        <h2>Settlement Summary</h2>
        <div id="settlement-summary"></div>
      </div>
    </section>
  );
}

export default Settlements;