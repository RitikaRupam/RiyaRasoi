import { useState, useEffect } from "react";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

function Navbar({ cartCount, openCart, openOrders, openAdminPanel }) {
  const [user, setUser] = useState(null);

  const [showPhoneLogin, setShowPhoneLogin] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminCred, setAdminCred] = useState({
    username: "",
    password: "",
  });

  const handleAdminChange = (e) => {
    setAdminCred({
      ...adminCred,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdminLogin = () => {
    if (adminCred.username === "admin" && adminCred.password === "1234") {
      const adminUser = {
        name: "Admin",
        role: "admin",
      };
      localStorage.setItem("riya_token", res.data.token);

      localStorage.setItem("riya_user", JSON.stringify(adminUser));
      setUser(adminUser);
      setShowAdminLogin(false);

      alert("Admin Login Successful ✅");
    } else {
      alert("Invalid credentials ❌");
    }
  };

  // Load user
  useEffect(() => {
    const savedUser = localStorage.getItem("riya_user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // GOOGLE LOGIN
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/google", {
        token: credentialResponse.credential,
      });

      localStorage.setItem("riya_token", res.data.token);
      localStorage.setItem("riya_user", JSON.stringify(res.data.user));

      setUser(res.data.user);
    } catch (err) {
      alert("Google Login Failed");
    }
  };

  // OTP
  const sendOtp = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/send-otp", {
        phone: "+91" + phone,
      });
      alert("OTP Sent!");
    } catch {
      alert("Failed to send OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        {
          phone: "+91" + phone,
          code: otp,
        },
      );

      localStorage.setItem("riya_token", res.data.token);
      localStorage.setItem("riya_user", JSON.stringify(res.data.user));

      setUser(res.data.user);
      setShowPhoneLogin(false);
    } catch {
      alert("Invalid OTP");
    }
  };

  const logout = () => {
    localStorage.removeItem("riya_token");
    localStorage.removeItem("riya_user");
    setUser(null);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">
          {/* 🍔 HAMBURGER */}
          <button onClick={openOrders} className="text-2xl">
            ☰
          </button>

          <h1 className="text-2xl font-bold text-orange-600">Riya Rasoi 🍲</h1>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          <button
            onClick={openCart}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg"
          >
            Cart ({cartCount})
          </button>

          {!user && (
            <>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => console.log("Login Failed")}
              />

              {/* {user?.role === "admin" && (
                <button
                  onClick={openAdminPanel}
                  className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                  Add Item ➕
                </button>
              )} */}

              <button
                onClick={() => setShowPhoneLogin(true)}
                className="border px-4 py-2 rounded-lg"
              >
                Login with Phone
              </button>

              <button
                onClick={() => setShowAdminLogin(true)}
                className="border px-4 py-2 rounded-lg"
              >
                Admin Login
              </button>
            </>
          )}

          {user && (
            <>
              <span className="text-sm text-gray-600">
                Hi, {user.name || user.phone || user.email}
              </span>

              <button
                onClick={logout}
                className="text-red-500 border px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      {/* PHONE MODAL */}
      {showPhoneLogin && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-80 space-y-4">
            <h2 className="font-bold">Login with Phone</h2>

            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone"
              className="border p-2 w-full"
            />

            <button
              onClick={sendOtp}
              className="bg-orange-500 text-white w-full py-2"
            >
              Send OTP
            </button>

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="OTP"
              className="border p-2 w-full"
            />

            <button
              onClick={verifyOtp}
              className="bg-green-500 text-white w-full py-2"
            >
              Verify
            </button>

            <button onClick={() => setShowPhoneLogin(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* ADMIN MODAL */}
      {showAdminLogin && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[999]">
          <div className="bg-white p-6 rounded-xl w-80 space-y-4">
            <h2 className="font-bold">Admin Login ⚙️</h2>

            <input
              name="username"
              value={adminCred.username}
              onChange={handleAdminChange}
              placeholder="Username"
              className="border p-2 w-full"
            />

            <input
              name="password"
              type="password"
              value={adminCred.password}
              onChange={handleAdminChange}
              placeholder="Password"
              className="border p-2 w-full"
            />

            <button
              onClick={handleAdminLogin}
              className="bg-black text-white w-full py-2"
            >
              Login
            </button>

            <button onClick={() => setShowAdminLogin(false)}>Cancel</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
