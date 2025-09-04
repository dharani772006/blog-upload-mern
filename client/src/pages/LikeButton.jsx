import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import '../styles/animations.css';

const LikeButton = ({ postId }) => {
  const [liked, setLiked] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    fetch(`/api/posts/${postId}/isLiked`)
      .then(res => res.json())
      .then(data => setLiked(data.liked));
  }, [postId]);

  const toggleLike = () => {
    fetch(`/api/posts/${postId}/toggleLike`, { method: 'POST' })
      .then(() => {
        setLiked(prev => !prev);
        toast.success(!liked ? '❤️ Liked!' : '❌ Like removed!');
        setAnimate(true);
        setTimeout(() => setAnimate(false), 300);
      });
  };

  return (
    <button
      className={`btn ${liked ? 'btn-danger' : 'btn-outline-danger'} ${animate ? 'pulse' : ''}`}
      onClick={toggleLike}
    >
      ❤️ {liked ? 'Liked' : 'Like'}
    </button>
  );
};

export default LikeButton;