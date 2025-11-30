const admin = require("firebase-admin");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

module.exports = (firebaseAdminApp) => {
  return async (req, res, next) => {
    try {
      // Expect client to send idToken in Authorization: Bearer <idToken>
      const authHeader = req.headers.authorization || "";
      const token = authHeader.split(" ")[1];
      if (!token) return res.status(401).json({ message: "No token provided" });

      // Verify with Firebase
      const decoded = await firebaseAdminApp.auth().verifyIdToken(token);
      // decoded contains uid, phone_number, etc
      const firebaseUid = decoded.uid;
      const phone = decoded.phone_number || decoded.email || null;

      // find or create user in DB
      let user = await User.findOne({ firebaseUid });
      if (!user) {
        user = await User.create({
          firebaseUid,
          phone,
          verified: true // since Firebase verified via OTP
        });
      }

      // Optionally issue server JWT for convenience
      const serverToken = jwt.sign({ uid: firebaseUid, id: user._id }, process.env.JWT_SECRET || "devsecret", { expiresIn: "7d" });

      req.user = user;
      req.serverToken = serverToken;
      next();
    } catch (err) {
      console.error("auth middleware error:", err);
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
};
