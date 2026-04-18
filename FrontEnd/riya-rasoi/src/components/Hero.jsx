import { useState } from "react";
import { motion } from "framer-motion";
import SpecialModal from "./SpecialModal";

function Hero({ setShowMenu }) {
  const [startAnimation, setStartAnimation] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const handleClick = () => {
    setStartAnimation(true);

    setTimeout(() => {
      setShowMenu(true);
    }, 1000); // match animation duration
  };

  return (
    <div className="relative overflow-hidden h-screen">
      {/* LEFT HALF */}
      <motion.div
        initial={{ x: 0 }}
        animate={startAnimation ? { x: "-100%" } : { x: 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="absolute left-0 top-0 w-1/2 h-full bg-white z-10 flex items-center justify-center"
      >
        <div className="max-w-md px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Taste the Love of <br />
            <span className="text-orange-500">Home-Cooked Food ❤️</span>
          </h2>

          <p className="mt-5 text-gray-600 text-lg">
            Fresh ingredients, authentic recipes, and meals prepared with care —
            just like home.
          </p>

          <button
            onClick={handleClick}
            className="mt-7 bg-orange-500 text-white px-6 py-3 rounded-xl text-lg hover:bg-orange-600 transition"
          >
            Order Now 🚀
          </button>
        </div>
      </motion.div>

      {/* RIGHT HALF */}
      <motion.div
        initial={{ x: 0 }}
        animate={startAnimation ? { x: "100%" } : { x: 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="absolute right-0 top-0 w-1/2 h-full bg-[#FFF6E9] flex items-center justify-center"
      >
        {/* 🔥 CLICKABLE CARD */}
        <div
          onClick={() => setShowModal(true)}
          className="relative z-20 bg-white p-6 rounded-2xl shadow-xl w-72 cursor-pointer hover:scale-105 transition"
        >
          <h3 className="text-lg font-semibold text-gray-700">
            Today’s Special 😋
          </h3>

          <p className="text-orange-500 text-2xl font-bold mt-2">
            Paneer Thali
          </p>
          <p className="text-gray-500 mt-2">
            Soft rotis, rich paneer gravy & jeera rice.
          </p>
          <button
            onClick={() => {
              console.log("OPEN MODAL"); // debug
              setShowModal(true);
            }}
            className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Click to View Details
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default Hero;
