// pages/CreatePost.jsx
import React, { useState } from "react";
import axios from "axios";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tagArray = tags.split(",").map(tag => tag.trim());

    try {
      const res = await axios.post("http://localhost:5000/api/posts", {
        title,
        description,
        tags: tagArray,
      });
      alert("Post created!");
      setTitle(""); setDescription(""); setTags("");
    } catch (err) {
      alert("Error creating post");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="form-control mb-2" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input className="form-control mb-2" placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} />
        <button className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
};

export default CreatePost;