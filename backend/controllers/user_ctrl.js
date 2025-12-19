const User = require("../models/user");
const { decrypt } = require("../utils/encryption");

exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // decrypt aadhaar before sending
    const decryptedAadhaar = decrypt(user.aadhaarEncrypted);

    res.status(200).json({
      name: user.name,
      email: user.email,
      aadhaar: decryptedAadhaar,
      createdAt: user.createdAt
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
