import axios from "axios";

const handleDelete = async () => {
  const token = localStorage.getItem("token");
  try {
    await axios.delete(`/api/blogs/delete/${blogId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    toast.success("Blog deleted!");
  } catch (err) {
    toast.error(err.response?.data?.message || "Error deleting blog");
  }
};