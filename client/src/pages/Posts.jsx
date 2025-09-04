import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { BookmarkContext } from "../context/BookmarkContext";
import "animate.css";

const Posts = () => {
  const { addBookmark, bookmarks } = useContext(BookmarkContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const isBookmarked = (id) => bookmarks.some((post) => post._id === id);

  useEffect(() => {
    axios.get("http://localhost:5000/api/posts") // Adjust to your backend URL
      .then((res) => {
        setPosts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center mt-5">Loading posts...</div>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📰 All Posts</h2>
      <div className="row">
        {posts.map((post, index) => (
          <div
            key={post._id}
            className="col-md-4 mb-4 animate__animated animate__fadeIn"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text">{post.description}</p>
                <div className="mb-2">
                  {(post.tags || []).map((tag, i) => (
                    <span key={i} className="badge bg-secondary me-1">{tag}</span>
                  ))}
                </div>
                <button
                  className={`btn ${isBookmarked(post._id) ? "btn-success" : "btn-outline-primary"}`}
                  onClick={() => addBookmark(post)}
                  disabled={isBookmarked(post._id)}
                >
                  {isBookmarked(post._id) ? "Bookmarked" : "Bookmark"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Posts;