// utils/bookmarkUtils.js

const STORAGE_KEY = "bookmarks";

// ✅ Get all bookmarked item IDs
export const getBookmarkedIds = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

// ✅ Check if a specific item is bookmarked
export const isBookmarked = (itemId) => {
  const bookmarks = getBookmarkedIds();
  return bookmarks.includes(itemId);
};

// ✅ Add a new bookmark
export const addBookmark = (itemId) => {
  const bookmarks = getBookmarkedIds();
  if (!bookmarks.includes(itemId)) {
    bookmarks.push(itemId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }
};

// ✅ Remove a bookmark
export const removeBookmark = (itemId) => {
  const bookmarks = getBookmarkedIds().filter(id => id !== itemId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
};

// ✅ Toggle bookmark status
export const toggleBookmark = (itemId) => {
  if (isBookmarked(itemId)) {
    removeBookmark(itemId);
  } else {
    addBookmark(itemId);
  }
};