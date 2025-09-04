// components/BookmarkButton.jsx
import React, { useState, useEffect, useContext } from "react";
import { getBookmarkedIds } from "../utils/bookmarkUtils";
import { toggleBookmarkBackend } from "../api/bookmarkApi";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { toast } from "react-toastify";
import { BookmarkContext } from "../context/BookmarkContext";
import "animate.css";

const BookmarkButton = ({ itemId }) => {
  const [bookmarked, setBookmarked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [animate, setAnimate] = useState(false);
  const { updateCount } = useContext(BookmarkContext);

  useEffect(() => {
    const ids = getBookmarkedIds();
    setBookmarked(ids.includes(itemId));
  }, [itemId]);

  const handleToggle = async () => {
    setLoading(true);
    try {
      await toggleBookmarkBackend(itemId);
      const newStatus = !bookmarked;
      setBookmarked(newStatus);
      setAnimate(true); // trigger animation
      updateCount();
      toast.success(newStatus ? "🔖 Bookmarked!" : "❌ Removed");
    } catch (err) {
      toast.error("Failed to update bookmark");
    } finally {
      setLoading(false);
      setTimeout(() => setAnimate(false), 500); // reset animation
    }
  };

  return (
    <button
      className="btn btn-outline-primary btn-sm d-flex align-items-center"
      onClick={handleToggle}
      disabled={loading}
      title={bookmarked ? "Remove Bookmark" : "Add Bookmark"}
    >
      {loading ? (
        <span className="spinner-border spinner-border-sm me-1" role="status" />
      ) : (
        <span className={animate ? "animate__animated animate__bounce" : ""}>
          {bookmarked ? <BsBookmarkFill /> : <BsBookmark />}
        </span>
      )}
    </button>
  );
};

export default BookmarkButton;