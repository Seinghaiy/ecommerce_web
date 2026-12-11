const Product = require("../models/productModel");
const { httpError } = require("../middleware/errorMiddleware");

exports.list = async (req, res) => res.json(await Product.findAll());

exports.get = async (req, res) => {
  const product = await Product.findById(Number(req.params.id) || 0);
  if (!product) throw httpError(404, "Product not found");
  res.json(product);
};
