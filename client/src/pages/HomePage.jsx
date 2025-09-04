import { useEffect, useState, useContext } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";
import { AuthContext } from "../context/AuthContext";

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  // Fetch posts on mount
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("/api/posts");
        setPosts(res.data);
      } catch (err) {
        console.error("Error fetching posts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Delete post (admin only)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(`/api/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });
      setPosts((prev) => prev.filter((post) => post._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete post.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📝 Latest Posts</h2>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : posts.length === 0 ? (
        <div className="text-muted text-center">No posts yet. Be the first to create one!</div>
      ) : (
        posts.map((post) => (
          <PostCard key={post._id} post={post} handleDelete={handleDelete} />
        ))
      )}
    </div>
  );
};

export default HomePage;