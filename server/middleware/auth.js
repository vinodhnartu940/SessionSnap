const { verify } = require("crypto");
const jwt = require("jsonwebtoken");
const { verifyAccessToken } = require("../utils/jwtUtils");

// Replace this with your actual secret key from config/env
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key";

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify JWT token
    // const decoded = jwt.verify(token, JWT_SECRET);
    const decoded = verifyAccessToken(token);

    // Attach user info to req.user (can include _id, email, etc)
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
}

module.exports = authMiddleware;
