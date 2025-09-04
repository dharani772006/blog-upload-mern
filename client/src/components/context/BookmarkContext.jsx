// context/BookmarkContext.jsx
import React, { createContext, useState } from "react";

export const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([
    {
      _id: "123",
      title: "React Basics",
      description: "Learn the fundamentals of React...",
      tags: ["React", "Frontend"],
    },
    {
      _id: "456",
      title: "MongoDB Essentials",
      description: "Understand how MongoDB stores data...",
      tags: ["MongoDB", "Backend"],
    },
  ]);

  const [count, setCount] = useState(bookmarks.length);

  const addBookmark = (post) => {
    if (!bookmarks.find((b) => b._id === post._id)) {
      setBookmarks([...bookmarks, post]);
      setCount((prev) => prev + 1);
    }
  };

  const removeBookmark = (id) => {
    setBookmarks((prev) => prev.filter((post) => post._id !== id));
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, count, addBookmark, removeBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
};