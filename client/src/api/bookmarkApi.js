import axios from "axios";

export const fetchBookmarks = async () => {
  const res = await axios.get("/api/bookmarks");
  return res.data;
};

export const toggleBookmarkBackend = async (itemId) => {
  const res = await axios.post("/api/bookmarks/toggle", { itemId });
  return res.data;
};