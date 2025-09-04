import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { LanguageContext } from '../context/LanguageContext';
import Text from '../components/Text';

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/blogs/${id}`)
      .then(res => {
        setTitle(res.data.title);
        setContent(res.data.content);
        setExistingImage(res.data.imageUrl);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading blog:', err);
        setLoading(false);
      });
  }, [id]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      if (image) formData.append('image', image);

      await axios.put(`/api/blogs/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      alert(language === 'ta' ? 'பதிவு புதுப்பிக்கப்பட்டது!' : 'Blog updated!');
      navigate(`/blog/${id}`);
    } catch (err) {
      console.error('Update failed:', err);
      alert(language === 'ta' ? 'புதுப்பிக்க முடியவில்லை.' : 'Failed to update blog.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p><Text en="Loading..." ta="ஏற்றுகிறது..." /></p>;

  return (
    <div className="edit-blog">
      <h2><Text en="Edit Blog" ta="பதிவை திருத்தவும்" /></h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        {/* Title */}
        <label><Text en="Title" ta="தலைப்பு" /></label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        {/* Content */}
        <label><Text en="Content" ta="உள்ளடக்கம்" /></label>
        <ReactQuill
          value={content}
          onChange={setContent}
          theme="snow"
          style={{ height: '200px', marginBottom: '20px' }}
        />

        {/* Image Upload */}
        <label><Text en="Replace Image" ta="படத்தை மாற்றவும்" /></label>
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {/* Preview New Image */}
        {previewUrl && (
          <img
            src={previewUrl}
            alt="New Preview"
            style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', marginTop: '1rem' }}
          />
        )}

        {/* Show Existing Image if no new preview */}
        {!previewUrl && existingImage && (
          <img
            src={existingImage}
            alt="Current"
            style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', marginTop: '1rem' }}
          />
        )}

        <button type="submit">
          <Text en="Update Blog" ta="பதிவை புதுப்பிக்கவும்" />
        </button>
      </form>
    </div>
  );
};

export default EditBlog;