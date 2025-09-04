import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = ({ language = "en", theme = "light" }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    if (!name || !email || !message) {
      toast.error(
        language === "en"
          ? "Please fill in all fields."
          : "தயவுசெய்து அனைத்து புலங்களையும் நிரப்பவும்."
      );
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(
          language === "en"
            ? "Message sent successfully!"
            : "செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!"
        );
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error(data.error || "Something went wrong.");
      }
    } catch (err) {
      toast.error("Server error. Please try again later.");
    }
  };

  return (
    <section className={`contact-section ${theme}`}>
      <h2>{language === "en" ? "Contact Us" : "எங்களை தொடர்பு கொள்ளுங்கள்"}</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          placeholder={language === "en" ? "Your Name" : "உங்கள் பெயர்"}
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder={language === "en" ? "Your Email" : "உங்கள் மின்னஞ்சல்"}
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder={language === "en" ? "Your Message" : "உங்கள் செய்தி"}
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {language === "en" ? "Send Message" : "செய்தியை அனுப்பவும்"}
        </button>
      </form>
    </section>
  );
};

export default Contact;