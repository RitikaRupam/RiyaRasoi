const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    address: {
      type: String,
    },

    items: [
      {
        name: String,
        price: Number,
        quantity: Number,
      },
    ],

    total: Number,

    paymentId: String,
    razorpayOrderId: String,

    status: {
      type: String,
      default: "Paid",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
