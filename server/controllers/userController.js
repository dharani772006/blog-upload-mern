import User from "../models/User.js";

// Toggle bookmark
export const toggleBookmark = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const postId = req.params.postId;

    if (!user) return res.status(404).json({ message: "User not found" });

    const alreadyBookmarked = user.bookmarkedPosts.includes(postId);

    if (alreadyBookmarked) {
      user.bookmarkedPosts.pull(postId);
    } else {
      user.bookmarkedPosts.push(postId);
    }

    await user.save();
    res.json({ success: true, bookmarkedPosts: user.bookmarkedPosts });
  } catch (err) {
    console.error("Bookmark toggle error:", err);
    res.status(500).json({ message: "Failed to toggle bookmark" });
  }
};

// Get all bookmarked posts
export const getBookmarkedPosts = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("bookmarkedPosts");
    res.json(user.bookmarkedPosts);
  } catch (err) {
    console.error("Fetch bookmarks error:", err);
    res.status(500).json({ message: "Failed to load bookmarks" });
  }
};