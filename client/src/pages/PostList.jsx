// pages/PostList.jsx
import React from "react";
import PostCard from "../components/PostCard";

const samplePosts = [
  { _id: "1", title: "React Basics", description: "Learn components and hooks." },
  { _id: "2", title: "JWT Authentication", description: "Secure your MERN app." },
  { _id: "3", title: "Bookmark Feature", description: "Save your favorite posts." },
];

const PostList = () => {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">📚 Posts</h2>
      {samplePosts.map(post => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
};

export default PostList;