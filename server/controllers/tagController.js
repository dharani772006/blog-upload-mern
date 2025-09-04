import Post from "../models/Post.js";

// Get trending tags based on frequency
export const getTrendingTags = async (req, res) => {
  try {
    const posts = await Post.find().select("tags");
    const tagCount = {};

    posts.forEach(post => {
      post.tags.forEach(tag => {
        tagCount[tag] = (tagCount[tag] || 0) + 1;
      });
    });

    const sortedTags = Object.entries(tagCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag, count]) => ({ tag, count }));

    res.json(sortedTags);
  } catch (err) {
    res.status(500).json({ message: "Error fetching trending tags" });
  }
};