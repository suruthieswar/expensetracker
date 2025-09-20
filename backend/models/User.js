const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: "Group", required: true },
  payer: { type: String, required: true }, // user email
  amount: { type: Number, required: true },
  contribution: { type: Number, default: 0 },
  description: { type: String, default: "Expense" },
  date: { type: Date, default: Date.now }
});

// Only define the model if it hasn't been defined yet
module.exports = mongoose.models.Expense || mongoose.model("Expense", expenseSchema);