// GET all tags
router.get('/getAllTags', async (req, res) => {
  try {
    const allTags = await Blog.distinct("tags");
    res.json(allTags);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tags" });
  }
});