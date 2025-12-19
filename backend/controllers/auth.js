const User = require("../models/user");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const { encrypt, decrypt } = require("../utils/encryption");

require("dotenv").config();

// const ALGORITHM = "aes-256-cbc";
// const SECRET_KEY = crypto
//   .createHash("sha256")
//   .update(process.env.AES_SECRET)
//   .digest();
// const IV = Buffer.alloc(16, 0);

// const encrypt = (text) => {
//   const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, IV);
//   let encrypted = cipher.update(text, "utf8", "hex");
//   encrypted += cipher.final("hex");
//   return encrypted;
// };

// const decrypt = (encryptedText) => {
//   const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, IV);
//   let decrypted = decipher.update(encryptedText, "hex", "utf8");
//   decrypted += decipher.final("utf8");
//   return decrypted;
// };

// ================= SIGNUP =================
exports.signup = async (req, res) => {
  try {
    const { name, email, password, aadhaar } = req.body;

    if (!name || !email || !password || !aadhaar) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!/^\d{12}$/.test(aadhaar)) {
        return res.status(400).json({
            message: "Aadhaar number must be exactly 12 digits"
        });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const aadhaarEncrypted = encrypt(aadhaar);

    await User.create({
      name,
      email,
      password: hashedPassword,
      aadhaarEncrypted
    });

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
// ================= SIGNIN =================

exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,          
      sameSite: "lax",
      maxAge: 60 * 60 * 1000  
    });

    res.status(200).json({
      message: "Login successful"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


exports.logout = async (req, res) => {
  try {
    // If you are using cookies
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax"
    });

    res.status(200).json({
      message: "Logged out successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Logout failed"
    });
  }
};



