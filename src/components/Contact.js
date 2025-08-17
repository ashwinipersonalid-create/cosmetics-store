import React, { useState } from "react";
import Footer from "./Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    // Opens user's email client
    window.location.href = `mailto:ashwinirithika06@gmail.com?subject=Message from ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
  };

  return (
    <div className="contact-section">
      <h2>Contact Us</h2>
      <p className="contact-subtext">
        Have questions or feedback? We'd love to hear from you!
      </p>

      <div className="contact-container">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Reach Us At:</h3>
          <p><strong>Email:</strong> ashwinirithika06@gmail.com</p>
          <p><strong>Phone:</strong> +91 9080818613</p>
          <p><strong>Address:</strong> 123 Beauty Lane, Chennai, India</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
