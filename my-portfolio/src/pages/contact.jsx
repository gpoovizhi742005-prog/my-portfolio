import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailto = `mailto:your-email@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <section className="contact">
      <div className="contact-heading">
        <h1>Contact <span>Me</span></h1>
        <p>Let's connect and create something amazing!</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h2>Let's Talk!</h2>
          <p>
            I'm currently looking for fresher opportunities.
            Feel free to contact me for job opportunities
            or collaboration.
          </p>

          <div className="contact-item">
            <span>📧</span>
            <div>
              <h3>Email</h3>
              <p>gpoovizhi742005@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>Chennai, Tamil Nadu</p>
            </div>
          </div>

          <div className="social-links">
            <a href="https://github.com/gpoovizhi742005-prog"
              target="_blank" rel="noreferrer">GitHub</a>

            <a href="https://www.linkedin.com/in/poovizhi-g-671943365/"
              target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message ✉️</button>
        </form>

      </div>
    </section>
  );
}

export default Contact;