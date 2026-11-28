
import React, { createContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  // Initialize user safely from localStorage
  const [user, setUser] = useState(() => {
    try {
      const userInfo = localStorage.getItem("userInfo");

      return userInfo ? JSON.parse(userInfo) : null;
    } catch (error) {
      console.error("Error reading userInfo:", error);
      localStorage.removeItem("userInfo");
      return null;
    }
  });

  // Login
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("userInfo", JSON.stringify(userData));
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("userInfo");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
