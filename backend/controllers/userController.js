const User = require("../models/userModel");
const { httpError } = require("../middleware/errorMiddleware");

exports.me = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) throw httpError(404, "User not found");
  res.json(user);
};

exports.update = async (req, res) => {
  const name = String(req.body?.name || "").trim();
  if (!name || name.length > 100) throw httpError(400, "Please enter your name");
  await User.updateName(req.userId, name);
  res.json(await User.findById(req.userId));
};
