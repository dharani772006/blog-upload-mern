export const createPost = async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const newPost = {
      title,
      content,
      tags,
      image: imagePath,
      user: req.user.id,
    };

    // Replace with DB save logic
    console.log("Post created:", newPost);
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getPostById = async (req, res) => {
  try {
    const postId = req.params.id;

    // Replace with DB fetch logic
    const dummyPost = {
      id: postId,
      title: "Sample Post",
      content: "This is a sample post.",
      tags: "react,node",
      image: "/uploads/sample.jpg",
    };

    res.json(dummyPost);
  } catch (err) {
    res.status(404).json({ message: "Post not found" });
  }
};