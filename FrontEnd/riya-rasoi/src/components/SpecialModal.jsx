import { useState } from "react";
import { motion } from "framer-motion";

function SpecialModal({ item, close, addToCart }) {
  const [quantity, setQuantity] = useState(1);

  if (!item) return null;

  const total = item.price * quantity;

  return (
    <>
      {/* 🔴 BACKDROP */}
      <div onClick={close} className="fixed inset-0 bg-black/50 z-40" />

      {/* 🟢 MODAL */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl"
      >
        {/* IMAGE */}
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover rounded-lg"
        />

        {/* TITLE */}
        <h2 className="text-2xl font-bold mt-4">{item.name}</h2>

        {/* DESCRIPTION */}
        <p className="text-gray-600 mt-2">{item.description}</p>

        {/* PRICE */}
        <div className="flex justify-between mt-4 items-center">
          <span className="text-orange-500 font-bold text-lg">
            ₹{item.price}
          </span>
          <span>⭐ {item.rating}</span>
        </div>

        {/* 🔥 QUANTITY SELECTOR */}
        <div className="flex items-center justify-between mt-5">
          <span className="font-semibold">Quantity</span>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              -
            </button>

            <span className="text-lg font-semibold">{quantity}</span>

            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              +
            </button>
          </div>
        </div>

        {/* TOTAL */}
        <div className="mt-4 text-lg font-bold">Total: ₹{total}</div>

        {/* BUTTONS */}
        <div className="mt-5 flex gap-3">
          {/* ADD TO CART */}
          <button
            onClick={() => {
              for (let i = 0; i < quantity; i++) {
                addToCart(item);
              }
              close();
            }}
            className="flex-1 bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600"
          >
            Add to Cart 🛒
          </button>

          {/* BUY NOW */}
          <button
            onClick={() => alert("Proceeding to payment 💳")}
            className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600"
          >
            Buy Now 💳
          </button>
        </div>
      </motion.div>
    </>
  );
}

export default SpecialModal;
