const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// REGISTER ROUTE
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    let userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Intha email id la user eyerkanave irukanga." });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create New User
    const newUser = new User({
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: "User Successfully Register Aaitanga!" });

  } catch (error) {
    res.status(500).json({ message: "Server-la etho error prachana iruku.", error: error.message });
  }
});
const jwt = require('jsonwebtoken'); // ஃபைலின் மேலே இதை இம்போர்ட் செய்து கொள்ளவும்

// LOGIN ROUTE
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. User இருக்காங்களானு செக் பண்றோம்
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Intha email-la endha user-um illai." });
    }

    // 2. Password கரெக்டானு செக் பண்றோம்
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Thappana Password. Marupadiyum try pannunga." });
    }

    // 3. Login சக்சஸ்னா, அவங்களுக்கு ஒரு Secret Token (JWT) தர்றோம்
    const token = jwt.sign(
      { id: user._with, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '1d' } // 1 நாள் வரை இந்த டோக்கன் செல்லும்
    );

    res.status(200).json({
      message: "Login Successfully!",
      token,
      user: { id: user._id, username: user.username, email: user.email }
    });

  } catch (error) {
    res.status(500).json({ message: "Server-la error.", error: error.message });
  }
});

module.exports = router;