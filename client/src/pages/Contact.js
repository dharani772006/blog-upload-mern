// src/pages/Contact.js
import React, { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";
import "./Contact.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const { language } = useContext(LanguageContext);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const labels = {
    en: {
      title: "Contact Me",
      name: "Name",
      email: "Email",
      message: "Message",
      button: "Send Message",
      success: "Message sent successfully!",
      error: "Failed to send message. Try again.",
    },
    ta: {
      title: "தொடர்பு கொள்ளுங்கள்",
      name: "பெயர்",
      email: "மின்னஞ்சல்",
      message: "செய்தி",
      button: "செய்தியை அனுப்பு",
      success: "செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!",
      error: "செய்தியை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    },
  };

  const { title, name, email, message, button, success, error } = labels[language];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success(success);
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error(error);
      }
    } catch (err) {
      toast.error(error);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-content" data-aos="fade-up">
        <h2>{title}</h2>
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

export default Contact;