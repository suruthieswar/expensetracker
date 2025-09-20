const express = require("express");
const router = express.Router();
const Group = require("../models/Group");
const Expense = require("../models/Expense");

// Add expense
router.post("/", async (req, res) => {
  try {
    const { groupId, payer, amount, contribution, description } = req.body;
    const expense = new Expense({ groupId, payer, amount, contribution, description });
    await expense.save();

    // push expense to group
    const group = await Group.findById(groupId);
    group.expenses.push(expense._id);
    await group.save();

    res.json({ success: true, expense });
  } catch (err) {
    res.json({ success: false, message: "Error adding expense", error: err });
  }
});

module.exports = router;