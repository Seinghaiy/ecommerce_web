const Cart = require("../models/cartModel");
const Product = require("../models/productModel");
const { httpError } = require("../middleware/errorMiddleware");

async function save(userId, productId, qty) {
  const product = await Product.findById(productId);
  if (!product) throw httpError(404, "Product not found");
  if (!Number.isInteger(qty) || qty < 1) throw httpError(400, "Quantity must be 1 or more");
  if (qty > product.stock) throw httpError(400, `Only ${product.stock} in stock`);
  await Cart.set(userId, productId, qty);
}

exports.get = async (req, res) => res.json(await Cart.findByUser(req.userId));

exports.add = async (req, res) => {
  const productId = Number(req.body?.productId) || 0;
  const qty = Number(req.body?.qty ?? 1);
  if (!Number.isInteger(qty) || qty < 1) throw httpError(400, "Quantity must be 1 or more");
  const current = (await Cart.findByUser(req.userId)).find(i => i.id === productId);
  await save(req.userId, productId, qty + (current ? current.qty : 0));
  res.status(201).json(await Cart.findByUser(req.userId));
};

exports.update = async (req, res) => {
  await save(req.userId, Number(req.params.productId) || 0, Number(req.body?.qty));
  res.json(await Cart.findByUser(req.userId));
};

exports.remove = async (req, res) => {
  await Cart.remove(req.userId, Number(req.params.productId) || 0);
  res.json(await Cart.findByUser(req.userId));
};
