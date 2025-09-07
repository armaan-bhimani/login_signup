import React, { useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import "./header.css";
import { AppContext } from "../context/appContext";

const Header = () => {
  const { user, getUserData } = useContext(AppContext);

  useEffect(() => {
    if (!user) {
      getUserData(); // ✅ fetch user only if not already set
    }
  }, [user, getUserData]);

  console.log("User in Header:", user);

  return (
    <div className="header">
      <img src={assets.header_img} alt="Logo" className="header-img" />
      <h1>
        Hey {user && user.name ? user.name : "Developer"}!{" "}
        <img src={assets.hand_wave} alt="wave" className="wave" />
      </h1>
      <h2>Welcome To Our App</h2>
      <p>
        Let's start building something amazing together 🚀  
        Your journey begins here.
      </p>
      <button>Get Started</button>
    </div>
  );
};

export default Header;
