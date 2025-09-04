import Comment from "../models/Comment.js";

// Get comments for a post
export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.id })
      .populate("author", "username")
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching comments" });
  }
};

// Add a new comment
export const addComment = async (req, res) => {
  try {
    const { content } = req.body;
    const newComment = new Comment({
      post: req.params.id,
      author: req.user._id,
      content,
    });
    await newComment.save();
    const populated = await newComment.populate("author", "username");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: "Error adding comment" });
  }
};