import { useEffect, useState } from "react";
import axios from "axios";

function OrderHistoryDrawer({ close }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("riya_token");

        const res = await axios.get("http://localhost:5000/api/orders", {
          headers: { Authorization: token },
        });

        setOrders(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="fixed inset-0 bg-black/40 flex z-50">
      {/* LEFT DRAWER */}
      <div className="bg-white w-96 p-6 overflow-y-auto shadow-xl">
        <h2 className="text-2xl font-bold text-orange-600 mb-4">
          Order History 📦
        </h2>

        {orders.length === 0 && <p>No orders yet</p>}

        {orders.map((order) => (
          <div key={order._id} className="border-b pb-4 mb-4">
            <p className="font-semibold">Order ID: {order._id.slice(-6)}</p>

            <p>Total: ₹{order.total}</p>

            <p>Status: {order.status}</p>

            <div className="mt-2 text-sm text-gray-600">
              {order.items.map((item) => (
                <p key={item.id}>
                  {item.name} × {item.quantity}
                </p>
              ))}
            </div>
          </div>
        ))}

        <button
          onClick={close}
          className="w-full bg-orange-500 text-white py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default OrderHistoryDrawer;
