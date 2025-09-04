import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import axios from "axios";

const MyProfile = () => {
  const { token } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axios
      .get("/api/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProfile(res.data))
      .catch(() => setProfile(null));
  }, [token]);

  if (!profile) return <p>Loading...</p>;

  const avatarUrl = profile.avatar || "https://via.placeholder.com/80x80?text=👤";

  return (
    <div className="container mt-4">
      <h2>My Profile</h2>
      <div className="card p-3 d-flex flex-row gap-3 align-items-center">
        <img
          src={avatarUrl}
          alt="avatar"
          className="rounded-circle"
          style={{ width: "80px", height: "80px" }}
        />
        <div>
          <h5>{profile.name}</h5>
          <p>{profile.email}</p>
          {profile.bio && <p>{profile.bio}</p>}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;