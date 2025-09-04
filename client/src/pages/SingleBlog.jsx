import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import DOMPurify from 'dompurify';
import { LanguageContext } from '../context/LanguageContext';
import Text from '../components/Text';

const SingleBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/blogs/${id}`)
      .then(res => {
        setBlog(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching blog:', err);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    const confirm = window.confirm(
      language === 'ta' ? 'இந்த பதிவை நீக்க விரும்புகிறீர்களா?' : 'Are you sure you want to delete this blog?'
    );
    if (!confirm) return;

    try {
      await axios.delete(`/api/blogs/${id}`);
      alert(language === 'ta' ? 'பதிவு நீக்கப்பட்டது!' : 'Blog deleted!');
      navigate('/');
    } catch (err) {
      console.error('Delete failed:', err);
      alert(language === 'ta' ? 'நீக்க முடியவில்லை.' : 'Failed to delete blog.');
    }
  };

  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };

  if (loading) return <p><Text en="Loading..." ta="ஏற்றுகிறது..." /></p>;
  if (!blog) return <p><Text en="Blog not found." ta="பதிவு கிடைக்கவில்லை." /></p>;

  return (
    <div className="single-blog">
      <h1>{blog.title}</h1>

      {blog.imageUrl && (
        <img
          src={blog.imageUrl}
          alt={blog.title}
          style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', marginBottom: '1rem' }}
        />
      )}

      <div
        className="blog-content"
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(blog.content),
        }}
      />

      <div className="actions" style={{ marginTop: '2rem' }}>
        <button onClick={handleEdit}>
          <Text en="✏️ Edit" ta="✏️ திருத்து" />
        </button>
        <button onClick={handleDelete}>
          <Text en="🗑️ Delete" ta="🗑️ நீக்கு" />
        </button>
        <button onClick={() => navigate('/')}>
          <Text en="← Back to Blogs" ta="← பதிவுகளுக்கு திரும்பு" />
        </button>
      </div>
    </div>
  );
};

export default SingleBlog;