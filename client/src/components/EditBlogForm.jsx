import axios from "axios";

const handleUpdate = async () => {
  const token = localStorage.getItem("token");
  try {
    await axios.put(`/api/blogs/edit/${blogId}`, { title, content }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    toast.success("Blog updated!");
  } catch (err) {
    toast.error(err.response?.data?.message || "Error editing blog");
  }
};