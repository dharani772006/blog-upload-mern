// server/routes/contact.js
const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();
require("dotenv").config();

// 🔐 Load credentials from .env
const { EMAIL_USER, EMAIL_PASS, EMAIL_RECEIVER } = process.env;

// 📤 POST route to handle contact form
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // 🧠 Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "All fields are required." });
  }

  try {
    // ✉️ Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    // 📦 Email content
    const mailOptions = {
      from: email,
      to: EMAIL_RECEIVER,
      subject: `New message from ${name}`,
      text: message,
    };

    // 🚀 Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({ success: false, error: "Failed to send message." });
  }
});

module.exports = router;