import React from 'react';

function Expenses({ active }) {
  return (
    <section className={`content-section${active ? ' active' : ''}`}>
      <div className="page-header">
        <h1>Expenses</h1>
        <p>Add and manage your expenses</p>
      </div>
      <div className="card">
        <h2>Add New Expense</h2>
        <button id="open-expense-modal" className="btn-primary">
          <i className="fas fa-plus"></i>
          Add Expense
        </button>
      </div>
      <div className="card">
        <h2>Recent Expenses</h2>
        <div id="expenses-list"></div>
      </div>
    </section>
  );
}

export default Expenses;