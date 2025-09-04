// routes/postRoutes.js
const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// ✅ GET all posts
router.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts" });
  }
});

// ✅ POST new post
router.post("/posts", async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required" });

    const newPost = new Post({ title, description, tags });
    const savedPost = await newPost.save();

    res.status(201).json(savedPost);
  } catch (error) {
    console.error("Error creating post:", error.message);
    res.status(500).json({ message: "Error creating post" });
  }
});

module.exports = router;