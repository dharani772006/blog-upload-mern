import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Spinner from "../components/Spinner";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="container mt-5">
      <h2>📊 Dashboard</h2>
      <div className="card mt-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Welcome, {user?.username}!</h5>
          <p className="card-text">You are logged in as <strong>{user?.role}</strong>.</p>
          <p className="card-text">Email: <span className="text-muted">{user?.email}</span></p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;