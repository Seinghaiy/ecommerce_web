const db = require("../config/database");
const { httpError } = require("../middleware/errorMiddleware");

// A transaction: either the whole order is saved, or nothing is.
exports.createFromCart = async (userId, info) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [items] = await conn.execute(
      `SELECT p.id, p.name, p.price, p.stock, c.quantity
       FROM cart_items c JOIN products p ON p.id = c.product_id
       WHERE c.user_id = ? ORDER BY p.id FOR UPDATE`, [userId]);
    if (!items.length) throw httpError(400, "Your cart is empty");
    const short = items.find(i => i.quantity > i.stock);
    if (short) throw httpError(400, `Only ${short.stock} left of ${short.name}`);

    // Prices come from the database, never from the browser. Work in cents.
    const subtotal = items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.quantity, 0);
    const shipping = subtotal >= 10000 ? 0 : 500;
    const total = (subtotal + shipping) / 100;

    const [order] = await conn.execute(
      `INSERT INTO orders (user_id, full_name, phone, address, city, payment_method, shipping, total)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, info.fullName, info.phone, info.address, info.city, info.payment, shipping / 100, total]);

    for (const i of items) {
      await conn.execute("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
        [order.insertId, i.id, i.quantity, i.price]);
      await conn.execute("UPDATE products SET stock = stock - ? WHERE id = ?", [i.quantity, i.id]);
    }
    await conn.execute("DELETE FROM cart_items WHERE user_id = ?", [userId]);
    await conn.commit();
    return { id: order.insertId, total };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

exports.findByUser = async userId =>
  (await db.execute("SELECT id, total, payment_method, created_at FROM orders WHERE user_id = ? ORDER BY id DESC", [userId]))[0];
