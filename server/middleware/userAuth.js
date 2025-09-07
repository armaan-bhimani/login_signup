import jwt from 'jsonwebtoken';

const userAuth = (req, res, next) => {
  const token = req.cookies.token; // 👈 Correct

  if (!token) {
    return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
  }
  
//   console.log(token);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // console.log(decoded.id);
    if (decoded.id) {
        // console.log("User ID from token:", decoded.id);
      req.userId = decoded.id;

      console.log("User ID from token:", decoded.id);
    } else {
      return res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Unauthorized: Invalid tokenN" });
  }
};

export default userAuth;
