const jwt = require("jsonwebtoken");

// Only lets logged-in users continue
module.exports = (req, res, next) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch (e) {
    res.status(401).json({ message: "Please log in" });
  }
};
