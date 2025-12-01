const express = require("express");
const router = express.Router();
const userModel = require("../model/user_model");
const bcrypt = require("bcrypt");
const { authMiddleware } = require("../middleware/auth");

// ===============================
// GET CURRENT LOGGED-IN USER
// ===============================
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await userModel
      .findById(req.user.id)
      .select("-hashedPassword -refreshToken");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ===============================
// GET ALL USERS
// ===============================
router.get("/user", async (req, res) => {
  try {
    const users = await userModel.find().select("-hashedPassword -refreshToken");
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===============================
// GET USER BY ID
// ===============================
router.get("/user/:id", async (req, res) => {
  try {
    const user = await userModel.findOne({ id: req.params.id }).select("-hashedPassword -refreshToken");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User found", data: user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ===============================
// UPDATE USER (PATCH)
// ===============================
router.patch("/user/:id", async (req, res) => {
  try {
    const updated = await userModel.updateOne(
      { id: req.params.id },
      { $set: req.body }
    );

    res.status(200).json({ message: "User updated successfully", data: updated });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ===============================
// UPDATE USER (PUT) - FIXED
// ===============================
router.put("/user/:id", async (req, res) => {
  try {
    const response = await userModel.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    );

    if (!response) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully",
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      message: "Couldn't update user",
      error: error.message,
    });
  }
});

// ===============================
// DELETE USER
// ===============================
router.delete("/user/:id", async (req, res) => {
  try {
    const response = await userModel.deleteOne({ id: req.params.id });

    if (response.deletedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User deleted successfully",
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      message: "Couldn't delete user",
      error: error.message,
    });
  }
});

module.exports = router;
