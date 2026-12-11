const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const { httpError } = require("../middleware/errorMiddleware");

const session = user => ({
  token: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" }),
  user: { id: user.id, name: user.name, email: user.email }
});
const text = v => (typeof v === "string" ? v.trim() : "");

exports.register = async (req, res) => {
  const name = text(req.body?.name), email = text(req.body?.email).toLowerCase();
  const password = req.body?.password;
  if (!name || name.length > 100) throw httpError(400, "Please enter your name");
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 190) throw httpError(400, "Please enter a valid email");
  if (typeof password !== "string" || password.length < 6) throw httpError(400, "Password needs at least 6 characters");
  if (await User.findByEmail(email)) throw httpError(409, "This email is already registered");
  const id = await User.create(name, email, await bcrypt.hash(password, 10));
  res.status(201).json(session({ id, name, email }));
};

exports.login = async (req, res) => {
  const user = await User.findByEmail(text(req.body?.email).toLowerCase());
  const ok = user && await bcrypt.compare(String(req.body?.password || ""), user.password_hash);
  if (!ok) throw httpError(401, "Wrong email or password");
  res.json(session(user));
};
