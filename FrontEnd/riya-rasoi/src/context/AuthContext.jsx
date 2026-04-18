import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load session from localStorage on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("riya_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email) => {
    const loggedInUser = { email, type: "user" };
    setUser(loggedInUser);
    localStorage.setItem("riya_user", JSON.stringify(loggedInUser));
  };

  const signup = (email) => {
    const newUser = { email, type: "user" };
    setUser(newUser);
    localStorage.setItem("riya_user", JSON.stringify(newUser));
  };

  const continueAsGuest = () => {
    const guestUser = { name: "Guest", type: "guest" };
    setUser(guestUser);
    localStorage.setItem("riya_user", JSON.stringify(guestUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("riya_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, continueAsGuest }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
