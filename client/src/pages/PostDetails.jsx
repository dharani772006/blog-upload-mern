import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/posts/${id}`);
        const data = await res.json();
        if (res.ok) {
          setPost(data);
        } else {
          alert(data.message || "Failed to load post");
        }
      } catch (err) {
        alert("Error fetching post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (!post) return <div className="text-center py-5">Post not found</div>;

  return (
    <div className="container py-4">
      <h2 className="mb-3">{post.title}</h2>

      {/* Image Preview */}
      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="img-fluid rounded mb-2"
          style={{ maxHeight: "300px", objectFit: "cover" }}
        />
      )}

      {/* Content */}
      <p className="lead">{post.content}</p>

      {/* Tags */}
      {post.tags && (
        <div className="mb-3">
          {post.tags.split(",").map((tag, idx) => (
            <span key={idx} className="badge bg-secondary me-2">
              {tag.trim()}
            </span>
          ))}
        </div>
      )}

      {/* Optional Bookmark Button */}
      {/* <button className="btn btn-outline-primary">Bookmark</button> */}
    </div>
  );
};

export default PostDetail;