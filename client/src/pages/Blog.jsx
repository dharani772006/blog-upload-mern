// src/pages/Blog.jsx
import React, { useEffect, useState, useContext } from "react";
import BlogPost from "../components/BlogPost";
import { LanguageContext } from "../context/LanguageContext";
import AOS from "aos";
import "aos/dist/aos.css";

const Blog = () => {
  const { language } = useContext(LanguageContext);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 800 });

    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error("Error fetching blog posts:", err);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="blog-container">
      {posts.map((post) => (
        <BlogPost
          key={post._id}
          title={post.title}
          content={post.content}
          date={post.date}
          language={language}
        />
      ))}
    </div>
  );
};

export default Blog;