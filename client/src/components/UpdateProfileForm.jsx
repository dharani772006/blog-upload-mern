import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE_URL = "http://localhost:5000/api";

const UpdateProfileForm = ({ user }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setUsername(user.username || "");
      setEmail(user.email || "");
    }
  }, []); // ✅ Now it's closed properly

  // Add handleSubmit and return JSX here 👇
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Your form inputs go here */}
    </form>
  );
};

export default UpdateProfileForm;