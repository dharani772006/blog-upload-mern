import React, { useContext, useState } from "react";
import { BookmarkContext } from "../context/BookmarkContext";
import Toast from "../components/Toast";
import "animate.css";

const BookmarkedPosts = () => {
  const { bookmarks, removeBookmark } = useContext(BookmarkContext);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  const handleRemove = (id, title) => {
    removeBookmark(id);
    setToast({ show: true, message: `"${title}" removed from bookmarks.` });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  const allTags = [
    ...new Set(bookmarks.flatMap((post) => post.tags || [])),
  ];

  const filtered = bookmarks.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.description?.toLowerCase().includes(search.toLowerCase());

    const matchesTag =
      activeTag === "All" || (post.tags || []).includes(activeTag);

    return matchesSearch && matchesTag;
  });

  return (
    <div className="container mt-4">
      <h2 className="mb-3">📌 Bookmarked Posts</h2>

      {/* Search Bar */}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search bookmarks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Tag Filters */}
      <div className="mb-4">
        <button
          className={`btn btn-sm me-2 ${activeTag === "All" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setActiveTag("All")}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            className={`btn btn-sm me-2 ${activeTag === tag ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Filtered Cards */}
      {filtered.length === 0 ? (
        <div className="alert alert-warning">No matching bookmarks found.</div>
      ) : (
        <div className="row">
          {filtered.map((post, index) => (
            <div
              key={post._id || index}
              className="col-md-4 mb-4 animate__animated animate__fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text">{post.description?.slice(0, 100)}...</p>
                  <div className="mb-2">
                    {(post.tags || []).map((tag, i) => (
                      <span key={i} className="badge bg-secondary me-1">{tag}</span>
                    ))}
                  </div>
                  <div className="d-flex justify-content-between">
                    <a href={`/posts/${post._id}`} className="btn btn-outline-primary">
                      View
                    </a>
                    <button
                      className="btn btn-outline-danger"
                      onClick={() => handleRemove(post._id, post.title)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Toast
        message={toast.message}
        show={toast.show}
        onClose={() => setToast({ show: false, message: "" })}
      />
    </div>
  );
};

export default BookmarkedPosts;