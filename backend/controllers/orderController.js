const Order = require("../models/orderModel");
const { httpError } = require("../middleware/errorMiddleware");

exports.create = async (req, res) => {
  const info = {};
  const limits = { fullName: 100, phone: 30, address: 255, city: 100, payment: 40 };
  for (const [key, max] of Object.entries(limits)) {
    const value = String(req.body?.[key] || "").trim();
    if (!value || value.length > max) throw httpError(400, `Please check the field: ${key}`);
    info[key] = value;
  }
  res.status(201).json(await Order.createFromCart(req.userId, info));
};

exports.list = async (req, res) => res.json(await Order.findByUser(req.userId));
