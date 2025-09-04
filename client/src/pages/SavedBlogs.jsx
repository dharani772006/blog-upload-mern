import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const SavedBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const token = useSelector((state) => state.user?.token);

  useEffect(() => {
    const fetchSavedBlogs = async () => {
      try {
        const res = await axios.get("/api/user/saved", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBlogs(res.data);
      } catch (err) {
        toast.error("Couldn't fetch saved blogs");
        console.error(err);
      }
    };

    fetchSavedBlogs();
  }, [token]);

  const handleUnsave = async (blogId) => {
    try {
      await axios.delete(`/api/user/unsave/${blogId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success("Blog removed from saved!");
      setBlogs((prev) => prev.filter((blog) => blog._id !== blogId));
    } catch (err) {
      toast.error("Couldn't unsave blog");
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">⭐ Your Saved Blogs</h2>

      {blogs.length === 0 ? (
        <div className="text-center">
          <img
            src="/images/no-saves.svg"
            alt="No saved blogs"
            style={{ maxWidth: "300px", marginBottom: "1rem" }}
          />
          <p className="lead text-muted">You haven’t saved any blogs yet.</p>
        </div>
      ) : (
        blogs.map((blog) => (
          <Card key={blog._id} className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>{blog.title}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">
                By {blog.user?.username}
              </Card.Subtitle>
              <Card.Text>
                {blog.content?.slice(0, 100)}...
              </Card.Text>
              <div className="d-flex gap-3">
                <Link to={`/blog/${blog._id}`}>
                  <Button variant="primary">Read More</Button>
                </Link>
                <Button
                  variant="outline-danger"
                  onClick={() => handleUnsave(blog._id)}
                >
                  🗑️ Unsave
                </Button>
              </div>
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
};

export default SavedBlogs;