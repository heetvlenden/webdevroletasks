const User = require("../models/user");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const { encrypt, decrypt } = require("../utils/encryption");
const axios = require("axios");

require("dotenv").config();

// ================= TURNSTILE VERIFICATION =================
const verifyTurnstileToken = async (token) => {
  try {
    const response = await axios.post(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        secret: process.env.YOUR_SECRET_KEY,
        response: token
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    
    return response.data.success;
  } catch (error) {
    console.error('Turnstile verification error:', error);
    return false;
  }
};

// ================= SIGNUP =================
exports.signup = async (req, res) => {
  try {
    const { name, email, password, aadhaar, turnstileToken } = req.body;

    // Verify Turnstile token first
    if (!turnstileToken) {
      return res.status(400).json({ 
        message: "Verification token missing. Please complete the challenge." 
      });
    }

    const isValidToken = await verifyTurnstileToken(turnstileToken);
    if (!isValidToken) {
      return res.status(400).json({ 
        message: "Verification failed. Please try again." 
      });
    }

    // Continue with existing validation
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
    const { email, password, turnstileToken } = req.body;

    // Verify Turnstile token first
    if (!turnstileToken) {
      return res.status(400).json({ 
        message: "Verification token missing. Please complete the challenge." 
      });
    }

    const isValidToken = await verifyTurnstileToken(turnstileToken);
    if (!isValidToken) {
      return res.status(400).json({ 
        message: "Verification failed. Please try again." 
      });
    }

    // Continue with existing validation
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

// ================= LOGOUT =================
exports.logout = async (req, res) => {
  try {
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