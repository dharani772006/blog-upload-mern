import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-4 text-danger">404</h1>
      <p className="lead">Oops! The page you're looking for doesn't exist.</p>

      <div className="mt-4">
        <Link to="/" className="btn btn-primary me-2">
          🏠 Go Home
        </Link>
        <Link to="/login" className="btn btn-outline-secondary">
          🔐 Login
        </Link>
      </div>
    </div>
  );
};

export default NotFound;