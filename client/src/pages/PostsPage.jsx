import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import PostCard from "../components/PostCard"; // Adjust path if needed

const PostsPage = () => {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);

  // ✅ Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("/api/posts");
        setPosts(res.data);
      } catch (error) {
        console.error("Fetch error:", error);
        toast.error("Failed to load posts.");
      }
    };

    fetchPosts();

    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  // ✅ Delete post
  const handleDelete = async (postId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Post deleted successfully!");

      // ✅ Refresh post list
      setPosts((prevPosts) => prevPosts.filter((post) => post._id !== postId));
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete post.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>All Posts</h2>
      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            user={user}
            handleDelete={handleDelete}
            handleEdit={(id) => navigate(`/edit-post/${id}`)}
          />
        ))
      )}
    </div>
  );
};

export default PostsPage;