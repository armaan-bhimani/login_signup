// server/Controller/authController.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import transporter from '../nodemailer/nodemailer.js';
// ====================== REGISTER ======================
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ success: false, message: "Please enter all the fields" });
  }

  try {
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: email,
      subject: 'Welcome to Our Service',
      text: `Hello ${newUser.name},\n\nThank you for registering at our service!\n\nBest regards,\nTeam`
    };

    await transporter.sendMail(mailOptions);

    return res.json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ====================== LOGIN ======================
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ success: false, message: "Please enter all the fields" });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordCorrect) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: existingUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.json({
      success: true,
      message: "Login successful",
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email
      }
    });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ====================== LOGOUT ======================
export const logout = (req, res) => {
  try {
    res.cookie('token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 0
    });
    return res.json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const sendVerifyOtp = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await User.findById(userId);

        if (user.isVerified) {
            return res.json({ success: false, message: "Account Already Verified" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpireAt = Date.now() + 10 * 60 * 1000; // 10 minutes from now

        user.verifyOtp = otp;
        user.verifyOtpExpireAt = otpExpireAt;
        await user.save();

        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: user.email,
            subject: 'Your Verification OTP',
            text: `Your OTP for email verification is ${otp}. It is valid for 10 minutes.`
        };

        await transporter.sendMail(mailOptions);

        res.json({ success: true, message: "OTP sent to your email" });

    }
    catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export const verifyAccount = async (req, res) => {
    try {
        const userId = req.userId;   // ✅ from middleware
const { otp } = req.body;

if (!otp) {
    return res.json({ success: false, message: "Please provide otp" });
}
const user = await User.findById(userId);

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        if(user.verifyOtp === '' || user.verifyOtp !== otp) {
            return res.json({ success: false, message: "Invalid OTP" });
        }
        if (Date.now() > user.verifyOtpExpireAt) {
            return res.json({ success: false, message: "OTP Expired" });
        }
        
        user.isVerified = true;
        user.verifyOtp = "";
        user.verifyOtpExpireAt = 0;
        await user.save();

        res.json({ success: true, message: "Account verified successfully" });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// server/Controller/authController.js

export const isAuthenticated = async (req, res) => {
  try {
    // `req.userId` is set inside userAuth middleware
    if (!req.userId) {
      return res.status(401).json({ success: false, message: "User not authenticated" });
    }

    return res.json({
      success: true,
      message: "User is authenticated",
      userId: req.userId
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const sendResetOtp = async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.json({ success: false, message: "Please provide email" });
    }
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpireAt = Date.now() + 15 * 60 * 1000; // 10 minutes from now

        user.resetPasswordOtp = otp;
        user.resetPasswordOtpExpireAt = otpExpireAt;
        await user.save();

        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: user.email,
            subject: 'Your Password Reset OTP',
            text: `Your OTP for password reset is ${otp}. It is valid for 15 minutes.`
        };

        await transporter.sendMail(mailOptions);
        return res.json({ success: true, message: "OTP sent to your email" });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}

export const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
        return res.json({ success: false, message: "Please provide all the fields" });
    }
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        if(user.resetPasswordOtp === '' || user.resetPasswordOtp !== otp) {
            return res.json({ success: false, message: "Invalid OTP" });
        }
        if (Date.now() > user.resetPasswordOtpExpireAt) {
            return res.json({ success: false, message: "OTP Expired" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetPasswordOtp = "";
        user.resetPasswordOtpExpireAt = 0;
        await user.save();

        return res.json({ success: true, message: "Password reset successfully" });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}