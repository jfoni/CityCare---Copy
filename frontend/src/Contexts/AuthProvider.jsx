import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import axios from "axios";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const api = axios.create({
    baseURL: "http://localhost:5000/api",
  });

  const registerUser = async (name, email, phone, password) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/register", { name, email, phone, password });
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const signInUser = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      const { token, user: userData } = response.data;
      localStorage.setItem("accessToken", token);
      localStorage.setItem("userData", JSON.stringify(userData));
      setUser(userData);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const logOut = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userData");
    setUser(null);
  };

  const updateUserProfile = (profile) => {
      // For now, just update local state if name or photo changes
      const updatedUser = { ...user, ...profile };
      setUser(updatedUser);
      localStorage.setItem("userData", JSON.stringify(updatedUser));
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("userData");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const authInfo = {
    registerUser,
    signInUser,
    user,
    loading,
    logOut,
    updateUserProfile,
    // Note: signInGoogle is removed as per custom backend requirement
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
