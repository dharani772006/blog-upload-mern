// pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [user, setUser] = useState(null);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("/api/admin/dashboard", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setData(res.data);
      setUser(res.data.user); // assuming backend sends user info
    })
    .catch(err => {
      if (err.response?.status === 403) {
        setUnauthorized(true);
      } else {
        console.error("Error fetching admin data:", err);
      }
    });
  }, []);

  // 🔐 Redirect if not admin
  if (unauthorized || (user && user.role !== "admin")) {
    return <Navigate to="/not-authorized" />;
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Admin Dashboard</h2>
      {data ? (
        <div className="card p-3">
          <h5>Welcome, {user?.username}</h5>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default AdminDashboard;