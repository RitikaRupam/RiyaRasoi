import { useEffect, useState } from "react";

function OrderTracking({ address, onClose }) {
  const [progress, setProgress] = useState(0);
  const [eta, setEta] = useState(30);

  // 🚴 DRIVER MOVEMENT
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 5));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // ⏱️ ETA COUNTDOWN
  useEffect(() => {
    const timer = setInterval(() => {
      setEta((t) => (t > 0 ? t - 1 : 0));
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-white z-[999] p-6 overflow-y-auto">
      <h2 className="text-2xl font-bold text-orange-600 mb-2">
        Your Order is on the way 🚀
      </h2>

      <p className="text-gray-600 mb-4">Delivering to: {address}</p>

      {/* ETA */}
      <div className="mb-4 text-lg font-semibold">
        ⏱️ Estimated Delivery: {eta} mins
      </div>

      {/* MAP (Google Maps Embed) */}
      <div className="rounded-xl overflow-hidden mb-4">
        <iframe
          title="map"
          width="100%"
          height="250"
          loading="lazy"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            address,
          )}&output=embed`}
        ></iframe>
      </div>

      {/* DRIVER TRACK */}
      <div className="relative h-24 bg-gray-100 rounded-xl flex items-center">
        <span className="absolute left-2">🏠</span>

        <div
          className="absolute transition-all duration-1000"
          style={{ left: `${progress}%` }}
        >
          🛵
        </div>

        <span className="absolute right-2">📍</span>
      </div>

      {/* PROGRESS */}
      <div className="mt-4">
        <div className="h-2 bg-gray-300 rounded">
          <div
            className="h-2 bg-orange-500 rounded"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <p className="mt-2 text-sm text-gray-500">
        Rider is on the way to your location 📦
      </p>

      <button
        onClick={onClose}
        className="mt-6 w-full bg-orange-500 text-white py-2 rounded"
      >
        Close
      </button>
    </div>
  );
}

export default OrderTracking;
