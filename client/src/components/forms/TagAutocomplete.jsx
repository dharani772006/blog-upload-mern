import React, { useEffect, useState } from "react";
import axios from "axios";

const TagAutocomplete = ({ onTagSelect }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const res = await axios.get("/api/tags");
        setSuggestions(res.data);
      } catch (err) {
        console.error("Error fetching tags:", err);
      }
    };
    fetchTags();
  }, []);

  const filtered = suggestions.filter((tag) =>
    tag.toLowerCase().includes(input.toLowerCase()) && tag !== input
  );

  const handleSelect = (tag) => {
    onTagSelect(tag);
    setInput("");
  };

  return (
    <div style={{ position: "relative" }}>
      <input
        type="text"
        className="form-control"
        placeholder="Enter a tag"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      {filtered.length > 0 && (
        <ul className="list-group position-absolute w-100 z-index-3 bg-white shadow">
          {filtered.map((tag, idx) => (
            <li
              key={idx}
              className="list-group-item list-group-item-action"
              onClick={() => handleSelect(tag)}
              style={{ cursor: "pointer" }}
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TagAutocomplete;