const mongoose = require('mongoose');

// Define all schemas in one place to avoid circular dependencies
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  password: { type: String, required: true },
  joined: { type: Date, default: Date.now }
});

const groupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  createdBy: { type: String, required: true },
  created: { type: Date, default: Date.now },
  members: [{ type: String, required: true }],
  expenses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Expense' }]
});

const expenseSchema = new mongoose.Schema({
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
  payer: { type: String, required: true },
  amount: { type: Number, required: true },
  contribution: { type: Number, default: 0 },
  description: { type: String, default: 'Expense' },
  date: { type: Date, default: Date.now }
});

// Define models only if they haven't been defined yet
const User = mongoose.models.User || mongoose.model('User', userSchema);
const Group = mongoose.models.Group || mongoose.model('Group', groupSchema);
const Expense = mongoose.models.Expense || mongoose.model('Expense', expenseSchema);

module.exports = {
  User,
  Group,
  Expense
};