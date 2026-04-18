const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Wallet = require("../models/Wallet"); // ✅ ADD THIS
const jwt = require("jsonwebtoken");
const Razorpay = require("razorpay");

// ---------------- AUTH MIDDLEWARE ----------------
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).send("No token provided");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // ✅ attach user
    next();
  } catch (err) {
    return res.status(401).send("Invalid token");
  }
};

// ---------------- RAZORPAY ----------------
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ---------------- CREATE ORDER ----------------
router.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to create order");
  }
});

// ---------------- VERIFY PAYMENT ----------------
router.post("/verify-payment", authMiddleware, async (req, res) => {
  try {
    const { items, total, paymentId, razorpayOrderId } = req.body;

    const order = await Order.create({
      userId: req.user.id, // ✅ FIXED
      items,
      total,
      paymentId,
      razorpayOrderId,
      status: paymentId.startsWith("COD") ? "Pending" : "Paid",
    });

    res.json({ success: true, order });
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to save order");
  }
});

// ---------------- GET WALLET ----------------
router.get("/wallet", authMiddleware, async (req, res) => {
  try {
    let wallet = await Wallet.findOne({ userId: req.user.id });

    if (!wallet) {
      wallet = await Wallet.create({ userId: req.user.id });
    }

    res.json(wallet);
  } catch (err) {
    console.error(err);
    res.status(500).send("Wallet fetch failed");
  }
});

// ---------------- TOP-UP ----------------
router.post("/wallet/topup", authMiddleware, async (req, res) => {
  try {
    const { amount } = req.body;

    const wallet = await Wallet.findOneAndUpdate(
      { userId: req.user.id },
      { $inc: { balance: amount } },
      { new: true, upsert: true },
    );

    res.json(wallet);
  } catch (err) {
    console.error(err);
    res.status(500).send("Top-up failed");
  }
});

// ---------------- WALLET PAY ----------------
router.post("/wallet/pay", authMiddleware, async (req, res) => {
  try {
    const { amount } = req.body;

    const wallet = await Wallet.findOne({ userId: req.user.id });

    if (!wallet || wallet.balance < amount) {
      return res.status(400).send("Insufficient balance");
    }

    wallet.balance -= amount;
    await wallet.save();

    res.json(wallet);
  } catch (err) {
    console.error(err);
    res.status(500).send("Wallet payment failed");
  }
});

module.exports = router;
