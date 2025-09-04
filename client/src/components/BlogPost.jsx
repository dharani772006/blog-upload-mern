// src/components/BlogPost.jsx
import React from "react";

const BlogPost = ({ title, content, date, language }) => {
  return (
    <div className="blog-post" data-aos="fade-up">
      <h2>{title[language]}</h2>
      <p>{content[language]}</p>
      <small>{date}</small>
    </div>
  );
};

export default BlogPost;