import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BlogItem from './BlogItem';

function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/blogs')
      .then(res => setBlogs(res.data));
  }, []);

  return (
    <div>
      {blogs.map(blog => <BlogItem key={blog._id} blog={blog} />)}
    </div>
  );
}

export default BlogList;