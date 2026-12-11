const db = require("../config/database");

exports.findByEmail = async email =>
  (await db.execute("SELECT * FROM users WHERE email = ?", [email]))[0][0];

exports.findById = async id =>
  (await db.execute("SELECT id, name, email, created_at FROM users WHERE id = ?", [id]))[0][0];

exports.create = async (name, email, hash) =>
  (await db.execute("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)", [name, email, hash]))[0].insertId;

exports.updateName = (id, name) => db.execute("UPDATE users SET name = ? WHERE id = ?", [name, id]);
