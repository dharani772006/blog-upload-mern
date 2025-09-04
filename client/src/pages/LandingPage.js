import React from "react";

const LandingPage = () => {
  return (
    <main className="container py-5">
      {/* 🏠 Home Section */}
      <section id="home" data-aos="fade-up" className="mb-5">
        <h1 className="display-4 text-center mb-3">Welcome to MyApp</h1>
        <p className="lead text-center">
          Build beautiful, responsive apps with smooth scroll and animation.
        </p>
      </section>

      {/* 📖 About Section */}
      <section id="about" data-aos="fade-left" className="mb-5">
        <h2 className="text-center mb-3">About Us</h2>
        <p className="text-center">
          We are passionate about creating inclusive, theme-aware, bilingual web experiences.
          Our mission is to empower developers with elegant tools and intuitive design.
        </p>
      </section>

      {/* 📬 Contact Section */}
      <section id="contact" data-aos="zoom-in" className="mb-5">
        <h2 className="text-center mb-3">Contact Us</h2>
        <form className="mx-auto" style={{ maxWidth: "500px" }}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" id="name" className="form-control" placeholder="Your name" />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" id="email" className="form-control" placeholder="you@example.com" />
          </div>
          <div className="mb-3">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea id="message" className="form-control" rows="4" placeholder="Your message"></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100">Send</button>
        </form>
      </section>
    </main>
  );
};

export default LandingPage;