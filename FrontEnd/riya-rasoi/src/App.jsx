import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Chatbot from "./components/Chatbot";
import Hero from "./components/Hero";
import FoodList from "./components/FoodList";
import CartDrawer from "./components/CartDrawer";
import AdminPanel from "./components/AdminPanel";
import OrderHistoryDrawer from "./components/OrderHistoryDrawer"; // ✅ ADD THIS

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showOrders, setShowOrders] = useState(false);

  // 🛒 ADD TO CART
  const addToCart = (food) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === food.id);

      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...prev, { ...food, quantity: 1 }];
    });
  };

  // ➕ INCREASE
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // ➖ DECREASE
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <>
      {/* 🟡 BEFORE CLICK → HERO */}
      {!showMenu && <Hero setShowMenu={setShowMenu} />}

      {/* 🟢 AFTER CLICK → MAIN APP */}
      {showMenu && (
        <>
          <Navbar
            cartCount={cart.reduce((t, i) => t + i.quantity, 0)}
            openCart={() => setShowCart(true)}
            openOrders={() => setShowOrders(true)} // ✅ IMPORTANT
          />

          {/* FOOD LIST */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <FoodList addToCart={addToCart} />
          </motion.div>
        </>
      )}

      {/* 🛒 CART */}
      {showCart && (
        <CartDrawer
          cart={cart}
          close={() => setShowCart(false)}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
        />
      )}

      {/* 📦 ORDER HISTORY DRAWER */}
      {showOrders && <OrderHistoryDrawer close={() => setShowOrders(false)} />}

      {/* 👑 ADMIN PANEL (OPTIONAL TRIGGER) */}
      {showAdminPanel && (
        <div className="p-6">
          <AdminPanel />
        </div>
      )}
      <Chatbot />
    </>
  );
}

export default App;
