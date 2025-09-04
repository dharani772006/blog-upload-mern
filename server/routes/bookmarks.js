const express = require("express");
const router = express.Router();
const User = require("../models/User"); // assumes bookmarks stored in user model
const authMiddleware = require("../middleware/auth"); // JWT auth

// ✅ Get all bookmarks
router.get("/", authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user.bookmarks || []);
});

// ✅ Toggle bookmark
router.post("/toggle", authMiddleware, async (req, res) => {
  const { itemId } = req.body;
  const user = await User.findById(req.user.id);

  const bookmarks = user.bookmarks || [];
  const index = bookmarks.indexOf(itemId);

  if (index > -1) {
    bookmarks.splice(index, 1); // remove
  } else {
    bookmarks.push(itemId); // add
  }

  user.bookmarks = bookmarks;
  await user.save();
  res.json({ success: true, bookmarks });
});

module.exports = router;