// client/src/components/ContactForm.jsx
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./ContactForm.css";

const ContactForm = ({ lang }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const labels = {
    en: {
      heading: "Contact Me",
      name: "Name",
      email: "Email",
      message: "Message",
      button: "Send Message",
      success: "Message sent successfully!",
      error: "Failed to send message.",
    },
    ta: {
      heading: "தொடர்பு கொள்ளுங்கள்",
      name: "பெயர்",
      email: "மின்னஞ்சல்",
      message: "செய்தி",
      button: "செய்தியை அனுப்பு",
      success: "செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!",
      error: "செய்தியை அனுப்ப முடியவில்லை.",
    },
  };

  const { heading, name, email, message, button, success, error } = labels[lang];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/contact", formData); // ✅ Proxy handles backend
      toast.success(success);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(error);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-content" data-aos="fade-up">
        <h2>{heading}</h2>
        <form onSubmit={handleSubmit} className="contact-form" data-aos="zoom-in">
          <input
            type="text"
            name="name"
            placeholder={name}
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder={email}
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder={message}
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">{button}</button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;