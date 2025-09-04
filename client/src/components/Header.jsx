import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const avatarUrl = user?.avatar || "https://via.placeholder.com/40x40?text=👤";

  const handleLogout = () => {
    const confirm = window.confirm("Are you sure you want to logout?");
    if (confirm) {
      logout();
      navigate("/login");
    }
  };

  return (
    <header className="d-flex justify-content-between align-items-center p-3 bg-light border-bottom">
      <div className="d-flex align-items-center gap-2">
        {token && user ? (
          <>
            <img
              src={avatarUrl}
              alt="avatar"
              className="rounded-circle"
              style={{ width: "40px", height: "40px" }}
            />
            <span className="fw-bold">Hi, {user.name || user.email}</span>
          </>
        ) : (
          <span className="text-muted">Welcome to the Blog App</span>
        )}
      </div>
      <div>
        {token ? (
          <>
            <button className="btn btn-link" onClick={() => navigate("/my-profile")}>
              🙍 My Profile
            </button>
            <button className="btn btn-outline-danger" onClick={handleLogout}>
              🔓 Logout
            </button>
          </>
        ) : (
          <button className="btn btn-primary" onClick={() => navigate("/login")}>
            🔐 Login
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;