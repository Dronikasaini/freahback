const jwt = require("jsonwebtoken");

// Authentication
const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return res.send("No token ❌");
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "secretKey");
    req.user = decoded;
    next();
  } catch (err) {
    res.send("Invalid token ❌");
  }
};

// Authorization (admin)
const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.send("Access Denied ❌");
  }
  next();
};

module.exports = { verifyToken, isAdmin };