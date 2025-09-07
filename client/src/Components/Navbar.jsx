import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import "./navbar.css";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/appContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

// ✅ set axios defaults once
axios.defaults.withCredentials = true;

const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, setUser, setIsLoggedIn } = useContext(AppContext);
  const [openDropdown, setOpenDropdown] = useState(false);

  console.log("User in Navbar:", user);

  const handleLogout = async () => {
    try {
      const response = await axios.post(`${backendUrl}/api/auth/logout`, {});
      if (response.data.success) {
        setIsLoggedIn(false);
        setUser(null);
        navigate("/");
        toast.success(response.data.message || "Logged out successfully");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="navbar">
      {/* Left side - Logo */}
      <img
        src={assets.logo}
        alt="Logo"
        className="navbar-logo"
        onClick={() => navigate("/")}
      />

      {/* Right side - User section */}
      <div className="navbar-right">
        {user ? (
          <div className="user-menu">
            {/* Avatar / Name button */}
            <div
              className="user-avatar"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              {user.name ? user.name[0].toUpperCase() : "U"}
            </div>

            {/* Dropdown (toggle on click) */}
            {openDropdown && (
              <ul className="dropdown">
                {!user.isVerified && (
                  <li onClick={() => navigate("/verify-email")}>Verify Email</li>
                )}
                <li onClick={handleLogout}>Logout</li>
              </ul>
            )}
          </div>
        ) : (
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
