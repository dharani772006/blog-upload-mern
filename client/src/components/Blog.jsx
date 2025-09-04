import React, { useEffect } from "react";
import BlogPost from "../components/BlogPost";
import blogPosts from "../data/blogPosts";
import AOS from "aos";
import "aos/dist/aos.css";

const Blog = ({ language }) => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="blog-container">
      {blogPosts.map((post) => (
        <BlogPost
          key={post.id}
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