import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [selectedTag, setSelectedTag] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const token = localStorage.getItem('userToken');
        const res = await axios.get('/api/blogs/user', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBlogs(res.data);
      } catch (error) {
        toast.error('Could not fetch blogs');
        console.error(error);
      }
    };

    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;

    try {
      const token = localStorage.getItem('userToken');
      await axios.delete(`/api/blogs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success('Blog deleted');
      setBlogs(prev => prev.filter(blog => blog._id !== id));
    } catch (error) {
      toast.error('Delete failed');
      console.error(error);
    }
  };

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const tagFilteredBlogs = selectedTag
    ? sortedBlogs.filter(blog => blog.tags.includes(selectedTag))
    : sortedBlogs;

  const allTags = [...new Set(blogs.flatMap(blog => blog.tags))];

  return (
    <div style={{ padding: '2rem' }}>
      <h2>My Blogs</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search by title..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{
          padding: '0.5rem',
          marginBottom: '1rem',
          width: '100%',
          maxWidth: '400px',
        }}
      />

      {/* ⏫ Sort */}
      <select
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
        style={{
          padding: '0.5rem',
          marginBottom: '1rem',
          width: '100%',
          maxWidth: '200px',
        }}
      >
        <option value="date">Newest First</option>
        <option value="title">Title A–Z</option>
      </select>

      {/* 🏷️ Tag Filter */}
      <select
        value={selectedTag}
        onChange={e => setSelectedTag(e.target.value)}
        style={{
          padding: '0.5rem',
          marginBottom: '2rem',
          width: '100%',
          maxWidth: '200px',
        }}
      >
        <option value="">All Tags</option>
        {allTags.map(tag => (
          <option key={tag} value={tag}>
            {tag}
          </option>
        ))}
      </select>

      {/* 🖼️ Display or Empty */}
      {tagFilteredBlogs.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <img
            src="https://undraw.co/api/illustrations/empty-search"
            alt="No blogs found"
            style={{ width: '300px', marginBottom: '1rem' }}
          />
          <p>No blogs match your filters or search.</p>
        </div>
      ) : (
        tagFilteredBlogs.map(blog => (
          <div
            key={blog._id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '1rem',
              marginBottom: '1rem',
              backgroundColor: '#f9f9f9',
            }}
          >
            <h3>{blog.title}</h3>
            <p>{blog.content}</p>
            <small>
              {blog.tags.length > 0 ? blog.tags.join(', ') : 'No tags'}
            </small>

            <div style={{ marginTop: '1rem' }}>
              <button
                onClick={() => navigate(`/edit-blog/${blog._id}`)}
                style={{
                  padding: '0.5rem',
                  marginRight: '1rem',
                  backgroundColor: '#eee',
                  borderRadius: '5px',
                }}
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => handleDelete(blog._id)}
                style={{
                  padding: '0.5rem',
                  backgroundColor: '#ffecec',
                  border: '1px solid #ff5555',
                  borderRadius: '5px',
                  color: '#b10000',
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyBlogs;