// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    if (user.role !== "admin") return res.status(403).json({ message: "Access denied" });

    req.user = user;
    next();
  });
};

module.exports = verifyAdmin;