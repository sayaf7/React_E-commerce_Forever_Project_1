const Order = require("../Models/orderModel");

// CREATE
exports.createOrder = async (req, res) => {
  const order = await Order.create(req.body);
  res.json(order);
};

// GET
exports.getOrders = async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
};

// DELETE
exports.deleteOrder = async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "deleted" });
};