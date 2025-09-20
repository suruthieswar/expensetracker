const express = require("express");
const router = express.Router();
const Group = require("../models/Group");
const Expense = require("../models/Expense");

// ================== Create Group ==================
router.post("/", async (req, res) => {
  try {
    const { name, createdBy, members } = req.body;
    if (!name || !createdBy) {
      return res.json({ success: false, message: "Group name and creator required" });
    }

    const newGroup = new Group({
      name,
      createdBy,
      members: members && members.length > 0 ? members : [createdBy]
    });

    await newGroup.save();
    res.json({ success: true, message: "Group created successfully", group: newGroup });
  } catch (err) {
    console.error("Error creating group:", err);
    res.json({ success: false, message: "Error creating group" });
  }
});

// ================== Get Groups by User ==================
router.get("/:email", async (req, res) => {
  try {
    const groups = await Group.find({ members: req.params.email })
      .populate("expenses");
    res.json({ success: true, groups });
  } catch (err) {
    console.error("Error fetching groups:", err);
    res.json({ success: false, message: "Error fetching groups" });
  }
});

// ================== Get Group Details ==================
router.get("/details/:id", async (req, res) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate("expenses");
    if (!group) {
      return res.json({ success: false, message: "Group not found" });
    }
    res.json({ success: true, group });
  } catch (err) {
    console.error("Error fetching group details:", err);
    res.json({ success: false, message: "Error fetching group details" });
  }
});

// ================== Add Member to Group ==================
router.put("/add-member/:id", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.json({ success: false, message: "Email required" });

    const group = await Group.findById(req.params.id);
    if (!group) return res.json({ success: false, message: "Group not found" });

    if (!group.members.includes(email)) {
      group.members.push(email);
      await group.save();
    }

    res.json({ success: true, message: "Member added", group });
  } catch (err) {
    console.error("Error adding member:", err);
    res.json({ success: false, message: "Error adding member" });
  }
});

// ================== Delete Group ==================
router.delete("/:id", async (req, res) => {
  try {
    const group = await Group.findByIdAndDelete(req.params.id);
    if (!group) return res.json({ success: false, message: "Group not found" });

    res.json({ success: true, message: "Group deleted" });
  } catch (err) {
    console.error("Error deleting group:", err);
    res.json({ success: false, message: "Error deleting group" });
  }
});

module.exports = router;