import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Bookmarks = () => {
  const [bookmarkedPosts, setBookmarkedPosts] = useState([]);

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const { data } = await axios.get("/api/users/bookmarked", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });
        setBookmarkedPosts(data);
      } catch (err) {
        console.error("Failed to fetch bookmarks", err);
      }
    };

    fetchBookmarks();
  }, []);

  const handleUnbookmark = async (postId) => {
    try {
      const { data } = await axios.put(`/api/users/bookmark/${postId}`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setBookmarkedPosts(data.bookmarkedPosts);
    } catch (err) {
      console.error("Unbookmark failed", err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Saved Posts 🔖</h2>
      {bookmarkedPosts.length === 0 ? (
        <p>No bookmarks yet.</p>
      ) : (
        <div className="row">
          {bookmarkedPosts.map(post => (
            <div key={post._id} className="col-md-4 mb-3">
              <div className="card h-100">
                {post.thumbnail && (
                  <img
                    src={`/uploads/${post.thumbnail}`}
                    className="card-img-top"
                    alt="Thumbnail"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text">{post.tags?.join(", ")}</p>
                  <Link to={`/posts/${post._id}`} className="btn btn-outline-primary me-2">
                    View Post
                  </Link>
                  <button className="btn btn-warning btn-sm" onClick={() => handleUnbookmark(post._id)}>
                    Unbookmark
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;