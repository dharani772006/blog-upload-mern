// middleware/isAdmin.js

/**
 * Middleware to restrict access to admin-only routes.
 * Assumes req.user is already populated by authMiddleware.
 */
module.exports = function (req, res, next) {
  // Check if user exists and has role 'admin'
  if (req.user && req.user.role === "admin") {
    return next(); // Allow access
  }

  // If not admin, deny access
  return res.status(403).json({ message: "Access denied. Admins only." });
};