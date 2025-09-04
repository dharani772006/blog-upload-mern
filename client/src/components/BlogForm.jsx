import React, { useState } from 'react';
import axios from 'axios';

function BlogForm() {
  const [form, setForm] = useState({ title: '', content: '', author: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/blogs', form);
    setForm({ title: '', content: '', author: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" />
      <textarea name="content" value={form.content} onChange={handleChange} placeholder="Content" />
      <input name="author" value={form.author} onChange={handleChange} placeholder="Author" />
      <button type="submit">Post</button>
    </form>
  );
}

export default BlogForm;