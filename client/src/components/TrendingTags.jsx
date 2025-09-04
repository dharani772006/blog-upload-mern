import React from "react";
import { useNavigate } from "react-router-dom";

const TrendingTags = () => {
  const navigate = useNavigate();

  // You can replace this with dynamic tags from backend later
  const tags = ["React", "Node", "MongoDB", "JavaScript", "CSS", "Express"];

  const handleTagClick = (tag) => {
    navigate(`/?tag=${tag}`);
  };

  return (
    <div className="mb-3">
      <h5>🔥 Trending Tags</h5>
      <div className="d-flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            className="btn btn-sm btn-outline-secondary"
            onClick={() => handleTagClick(tag)}
          >
            #{tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TrendingTags;