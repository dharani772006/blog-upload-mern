// pages/EditProfile.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditProfile = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get("/api/profile", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setForm({ name: res.data.name, email: res.data.email, password: "" });
    })
    .catch(err => {
      toast.error("Failed to load profile");
    });
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    axios.put("/api/profile", form, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      toast.success("Profile updated successfully!");
    })
    .catch(err => {
      toast.error("Update failed");
    });
  };

  return (
    <div className="container mt-5">
      <h2>Edit Profile</h2>
      <form onSubmit={handleSubmit} className="mt-4">
        <div className="mb-3">
          <label>Name</label>
          <input type="text" name="name" className="form-control"
            value={form.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input type="email" name="email" className="form-control"
            value={form.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>New Password</label>
          <input type="password" name="password" className="form-control"
            value={form.password} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary">Update</button>
      </form>
    </div>
  );
};

export default EditProfile;