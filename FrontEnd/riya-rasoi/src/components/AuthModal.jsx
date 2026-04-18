import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function AuthModal({ close }) {
  const { login, signup, continueAsGuest } = useAuth();
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState("login");

  const handleSubmit = () => {
    if (!email) return alert("Enter email");

    mode === "login" ? login(email) : signup(email);
    close();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-2xl w-96 shadow-xl">
        <h2 className="text-2xl font-bold text-orange-600 mb-4">
          {mode === "login" ? "Login" : "Sign Up"}
        </h2>

        <input
          type="email"
          placeholder="Enter email"
          className="w-full border p-3 rounded-lg mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600"
        >
          {mode === "login" ? "Login" : "Create Account"}
        </button>

        <button
          onClick={() => continueAsGuest()}
          className="w-full mt-3 border py-3 rounded-lg hover:bg-gray-100"
        >
          Continue as Guest
        </button>

        <p className="mt-4 text-sm text-center">
          {mode === "login" ? "No account?" : "Already registered?"}
          <span
            className="text-orange-500 cursor-pointer ml-2"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
          >
            {mode === "login" ? "Sign Up" : "Login"}
          </span>
        </p>

        <button className="mt-4 text-gray-400 text-sm" onClick={close}>
          Close
        </button>
      </div>
    </div>
  );
}

export default AuthModal;
