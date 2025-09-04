import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import Text from '../components/Text';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const CreateBlog = () => {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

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

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (image) formData.append('image', image);

    try {
      await axios.post('/api/blogs', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert(language === 'ta' ? 'பதிவு வெற்றிகரமாக உருவாக்கப்பட்டது!' : 'Blog created successfully!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(language === 'ta' ? 'பதிவை உருவாக்க முடியவில்லை.' : 'Failed to create blog.');
    }
  };

  return (
    <div className="create-blog">
      <h2><Text en="Write a New Blog" ta="புதிய பதிவை எழுதுங்கள்" /></h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label><Text en="Title" ta="தலைப்பு" /></label>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />

        <label><Text en="Content" ta="உள்ளடக்கம்" /></label>
        <ReactQuill value={content} onChange={setContent} theme="snow" />

        <label><Text en="Upload Image" ta="படத்தை பதிவேற்றவும்" /></label>
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {/* Image Preview */}
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Preview"
            style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', marginTop: '1rem' }}
          />
        )}

        <button type="submit">
          <Text en="Submit" ta="சமர்ப்பிக்கவும்" />
        </button>
      </form>
    </div>
  );
};

export default CreateBlog;