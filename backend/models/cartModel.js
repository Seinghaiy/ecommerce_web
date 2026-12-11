const db = require("../config/database");

exports.findByUser = async userId => (await db.execute(
  `SELECT p.id, p.name, p.price, p.image, p.stock, c.quantity AS qty
   FROM cart_items c JOIN products p ON p.id = c.product_id
   WHERE c.user_id = ? ORDER BY p.id`, [userId]))[0];

exports.set = (userId, productId, qty) => db.execute(
  `INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)
   ON DUPLICATE KEY UPDATE quantity = ?`, [userId, productId, qty, qty]);

exports.remove = (userId, productId) =>
  db.execute("DELETE FROM cart_items WHERE user_id = ? AND product_id = ?", [userId, productId]);
