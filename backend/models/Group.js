const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  createdBy: { type: String, required: true }, // user email
  created: { type: Date, default: Date.now },
  members: [{ type: String, required: true }], // array of user emails
  expenses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Expense" }]
});

module.exports = mongoose.model("Group", groupSchema);