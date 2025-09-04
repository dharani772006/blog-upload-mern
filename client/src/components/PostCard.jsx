import React from "react";

const PostCard = ({ post, user, handleEdit, handleDelete }) => {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{post.title}</h5>
        <p className="card-text">{post.content}</p>
        <div className="d-flex justify-content-between align-items-center">
          <small className="text-muted">Tags: {post.tags.join(", ")}</small>

          {/* ✅ Admin-only buttons */}
          {user?.role === "admin" && (
            <div>
              <button
                className="btn btn-sm btn-outline-primary me-2"
                onClick={() => handleEdit(post._id)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => handleDelete(post._id)}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostCard;