const express = require("express");
const router = express.Router();
const BlogPost = require("../models/BlogPost");

router.get("/", async (req, res) => {
  try {
    const posts = await BlogPost.find().sort({ date: -1 });
    res.status(200).json(posts);
  } catch (err) {
    console.error("Error fetching blog posts:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;