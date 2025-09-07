import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ✅ Create context
export const AppContext = createContext();

// ✅ Configure axios globally
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
axios.defaults.baseURL = backendUrl;
axios.defaults.withCredentials = true; // ✅ ensures cookies (token) are always sent

export const AppContextProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // ✅ Check authentication state
  const getAuthState = async () => {
    try {
      const { data } = await axios.get("/api/auth/is-auth");
      console.log("Auth State Response:", data);

      if (data.success) {
        setIsLoggedIn(true);
        if (data.data) {
          setUser(data.data); // ✅ user info returned directly
        } else {
          getUserData(); // fallback
        }
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    } catch (error) {
      console.error("Auth check failed:", error.response?.data || error.message);
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  // ✅ Fetch user data
  const getUserData = async () => {
    try {
      const { data } = await axios.get("/api/user/data");
      console.log("User Data Response:", data);

      if (data.success) {
        setUser(data.data); // ✅ always use data.data
      } else {
        toast.error(data.message);
        setUser(null);
      }
    } catch (error) {
      console.error("User fetch failed:", error.response?.data || error.message);
      setUser(null);
    }
  };

  // ✅ Logout
  const logout = async () => {
    try {
      const { data } = await axios.post("/api/auth/logout");
      if (data.success) {
        setIsLoggedIn(false);
        setUser(null);
        toast.success("Logged out successfully");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  // ✅ Run once on app start
  useEffect(() => {
    getAuthState();
  }, []);

  // ✅ Values to share
  const value = {
    backendUrl,
    isLoggedIn,
    setIsLoggedIn,
    user,
    setUser,
    getUserData,
    getAuthState,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
