const db = require("../config/database");

exports.findAll = async () => (await db.query("SELECT * FROM products ORDER BY id"))[0];
exports.findById = async id => (await db.execute("SELECT * FROM products WHERE id = ?", [id]))[0][0];
