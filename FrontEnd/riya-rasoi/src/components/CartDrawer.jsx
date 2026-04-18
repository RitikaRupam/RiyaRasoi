import axios from "axios";
import { useState, useEffect } from "react";

function CartDrawer({ cart, close, increaseQty, decreaseQty }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [walletBalance, setWalletBalance] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [topupAmount, setTopupAmount] = useState("");
  const [address, setAddress] = useState("");

  // 🔄 LOAD WALLET
  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const token = localStorage.getItem("riya_token");

        const res = await axios.get(
          "http://localhost:5000/api/payment/wallet",
          { headers: { Authorization: token } },
        );

        setWalletBalance(res.data.balance);
      } catch (err) {
        console.error(err);
      }
    };

    fetchWallet();
  }, []);

  // 💰 TOP-UP
  const handleTopUp = async () => {
    if (!topupAmount) return alert("Enter amount");

    try {
      const token = localStorage.getItem("riya_token");

      const res = await axios.post(
        "http://localhost:5000/api/payment/wallet/topup",
        { amount: Number(topupAmount) },
        { headers: { Authorization: token } },
      );

      setWalletBalance(res.data.balance);
      setTopupAmount("");
      alert("Wallet recharged 💰");
    } catch (err) {
      console.error(err);
      alert("Top-up failed");
    }
  };

  // 💳 RAZORPAY
  const handlePayment = async () => {
    try {
      const { data: order } = await axios.post(
        "http://localhost:5000/api/payment/create-order",
        { amount: Number(total) },
      );

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Riya Rasoi",
        description: "Food Order",
        order_id: order.id,

        handler: async function (response) {
          alert("Payment Successful 🎉");

          try {
            const token = localStorage.getItem("riya_token");

            await axios.post(
              "http://localhost:5000/api/payment/verify-payment",
              {
                items: cart,
                total,
                paymentId: response.razorpay_payment_id,
                razorpayOrderId: response.razorpay_order_id,
              },
              {
                headers: { Authorization: token },
              },
            );

            setShowSuccess(true);
          } catch (err) {
            console.error(err);
            alert("Order save failed");
          }
        },

        theme: { color: "#f97316" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Payment Failed");
    }
  };

  // 💳 WALLET + COD
  const handleCustomPayment = async () => {
    if (paymentMethod === "razorpay") {
      return handlePayment();
    }

    const token = localStorage.getItem("riya_token");

    try {
      // ✅ COD ADDRESS VALIDATION
      if (paymentMethod === "cod" && !address) {
        alert("Please enter delivery address 📍");
        return;
      }

      if (paymentMethod === "wallet") {
        if (walletBalance < total) {
          alert("Insufficient balance ❌");
          return;
        }

        await axios.post(
          "http://localhost:5000/api/payment/wallet/pay",
          { amount: total },
          { headers: { Authorization: token } },
        );

        setWalletBalance((prev) => prev - total);
      }

      // ✅ SAVE ORDER (WITH ADDRESS)
      await axios.post(
        "http://localhost:5000/api/payment/verify-payment",
        {
          items: cart,
          total,
          address, // ✅ ADDED
          paymentId:
            paymentMethod === "wallet"
              ? "WALLET_" + Date.now()
              : "COD_" + Date.now(),
        },
        {
          headers: { Authorization: token },
        },
      );

      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  // 🎉 SUCCESS UI
  if (showSuccess) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-[999]">
        <div className="bg-white p-10 rounded-xl text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            Order Placed Successfully 🎉
          </h2>

          <button
            onClick={() => {
              setShowSuccess(false);
              close();
            }}
            className="bg-orange-500 text-white px-6 py-2 rounded"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="bg-white w-96 p-6 space-y-4 overflow-y-auto shadow-xl">
        <h2 className="text-2xl font-bold text-orange-600">Your Cart</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center">
            <p>{item.name}</p>

            <div className="flex gap-2">
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>
          </div>
        ))}

        <hr />
        <p className="font-bold">Total: ₹{total}</p>

        {/* PAYMENT OPTIONS */}
        <div className="space-y-3">
          <h3 className="font-semibold">Payment Method</h3>

          <div
            onClick={() => setPaymentMethod("razorpay")}
            className={`p-3 border rounded cursor-pointer ${
              paymentMethod === "razorpay" ? "bg-orange-100" : ""
            }`}
          >
            💳 Pay Online (Razorpay)
          </div>

          <div
            onClick={() => setPaymentMethod("wallet")}
            className={`p-3 border rounded cursor-pointer ${
              paymentMethod === "wallet" ? "bg-orange-100" : ""
            }`}
          >
            💰 Wallet (₹{walletBalance})
          </div>

          {paymentMethod === "wallet" && (
            <div className="flex gap-2">
              <input
                type="number"
                value={topupAmount}
                onChange={(e) => setTopupAmount(e.target.value)}
                placeholder="Add money"
                className="border p-2 w-full"
              />
              <button
                onClick={handleTopUp}
                className="bg-blue-500 text-white px-3"
              >
                Add
              </button>
            </div>
          )}

          <div
            onClick={() => setPaymentMethod("cod")}
            className={`p-3 border rounded cursor-pointer ${
              paymentMethod === "cod" ? "bg-orange-100" : ""
            }`}
          >
            💵 Cash on Delivery
          </div>
        </div>

        {/* ✅ ADDRESS INPUT (FIXED POSITION) */}
        {paymentMethod === "cod" && (
          <div className="space-y-2">
            <h3 className="font-semibold">Delivery Address</h3>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your delivery address..."
              className="w-full border p-2 rounded"
            />
          </div>
        )}

        <button
          onClick={handleCustomPayment}
          className="w-full bg-green-500 text-white py-3 rounded"
        >
          {paymentMethod === "razorpay"
            ? "Pay Online 💳"
            : paymentMethod === "wallet"
              ? "Pay via Wallet 💰"
              : "Place Order 🚚"}
        </button>

        <button
          onClick={close}
          className="w-full bg-orange-500 text-white py-2"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default CartDrawer;
