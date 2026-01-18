const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // The header should be: "Bearer <token>"
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Invalid token format" });
  }

  try {
    const decoded = jwt.verify(token, "mySuperSecretKey123"); // use the same key you used when signing
    req.user = decoded; // attach decoded info to request
    next(); // allow access
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized, token invalid" });
  }
};

module.exports = verifyToken;
