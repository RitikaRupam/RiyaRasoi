require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const paymentRoutes = require("./routes/payment");
const adminRoutes = require("./routes/admin");

const authRoutes = require("./routes/auth");
const chatRoutes = require("./routes/chat");

const app = express();

// ✅ CORS first
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// ✅ THIS LINE FIXES YOUR ERROR
app.use(express.json());

// ✅ Routes AFTER json middleware
app.use("/api/auth", authRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/admin", adminRoutes);

//For chatbot
app.use("/api/chat", chatRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));
