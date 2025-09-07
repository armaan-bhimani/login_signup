// server/Routes/authRoutes.js
import express from "express";
import { register, login, logout, sendVerifyOtp, verifyAccount, isAuthenticated, sendResetOtp, resetPassword } from "../Controller/authController.js";
import userAuth from "../middleware/userAuth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.post("/send-verify-otp",userAuth,sendVerifyOtp);
router.post("/verifyaccount",userAuth,verifyAccount);
router.get("/is-auth",userAuth,isAuthenticated);
router.post("/send-reset-otp",sendResetOtp);
router.post("/reset-password",resetPassword);

export default router;
