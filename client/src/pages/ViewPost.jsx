import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ViewPost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`/api/posts/${id}`);
        setPost(res.data);
      } catch (err) {
        console.error("Error loading post:", err);
        alert("Failed to load post.");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (!post) {
    return <div className="text-center mt-5 text-danger">Post not found.</div>;
  }

  return (
    <div className="container mt-4">
      <h2>{post.title}</h2>

      {/* Author and Date */}
      <p className="text-muted">
        By {post.author?.name || "Unknown"} on{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      {/* Tags */}
      {post.tags?.length > 0 && (
        <div className="mb-3">
          {post.tags.map((tag, idx) => (
            <span key={idx} className="badge bg-secondary me-1">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Image */}
      {post.imageUrl && (
        <div className="mb-3">
          <img
            src={post.imageUrl}
            alt="Post"
            className="img-fluid rounded"
            style={{ maxHeight: "400px" }}
          />
        </div>
      )}

      {/* Rich Content */}
      <div
        className="border p-3 rounded"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
};

export default ViewPost;