const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    address: Object,
    paymentMethod: String,
    total: Number,
    items: Array,
    status: {
      type: String,
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);