import User from '../models/user.js';

export const getUserData = async (req, res) => {
  try {
    const userId = req.userId;   // ✅ from middleware
    const user = await User.findById(userId);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      data: {
        name: user.name,
        isVerified: user.isVerified
      }
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
