import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import "./login.css";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/appContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { backendUrl, setIsLoggedIn, getUserData } = useContext(AppContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      axios.defaults.withCredentials = true;

      if (state === "Sign Up") {
        const { data } = await axios.post(
          backendUrl + "/api/auth/register",
          { name, email, password }
        );

        if (data.success) {
          setIsLoggedIn(true);
          await getUserData();
          navigate("/");
        } else {
          toast.error(data.message || "Registration failed");
        }
      } else {
        const { data } = await axios.post(
          backendUrl + "/api/auth/login",
          { email, password },
          { withCredentials: true }
        );

        if (data.success) {
          setIsLoggedIn(true);
          await getUserData();
          navigate("/");
        } else {
          toast.error(data.message || "Login failed");
        }
      }
    } catch (error) {
      console.error("Auth request failed:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="login">
      {/* Logo */}
      <img onClick={() => navigate("/")} src={assets.logo} alt="logo" />

      {/* Heading */}
      <div>
        <h2>{state === "Sign Up" ? "Create Account" : "Login"}</h2>
        <p>{state === "Sign Up" ? "Create your account" : "Login to your account!"}</p>
      </div>

      {/* Form */}
      <form onSubmit={onSubmitHandler}>
        {state === "Sign Up" && (
          <div>
            <img src={assets.person_icon} alt="" />
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type="text"
              placeholder="Full Name"
              required
            />
          </div>
        )}

        <div>
          <img src={assets.mail_icon} alt="" />
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Email id"
            required
          />
        </div>

        <div>
          <img src={assets.lock_icon} alt="" />
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="Password"
            required
          />
        </div>

        <p onClick={() => navigate("/reset-password")} className="forget-pass">
          Forgot password?
        </p>

        <button type="submit">{state}</button>
      </form>

      {/* Toggle text */}
      {state === "Sign Up" ? (
        <p>
          Already have an account?{" "}
          <span onClick={() => setState("Login")}>Login here</span>
        </p>
      ) : (
        <p>
          Don’t have an account?{" "}
          <span onClick={() => setState("Sign Up")}>Sign up here</span>
        </p>
      )}
    </div>
  );
};

export default Login;
