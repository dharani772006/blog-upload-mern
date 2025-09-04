import React from 'react';

function BlogItem({ blog }) {
  return (
    <div style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
      <h3>{blog.title}</h3>
      <p>{blog.content}</p>
      <small>— {blog.author}</small>
    </div>
  );
}

export default BlogItem;