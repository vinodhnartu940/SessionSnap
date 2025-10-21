import React from "react";
import contactImg from "../assets/contact-us.svg"; // Add your own image

export default function Contact() {
  return (
    <div className="page contact-page">
      <h2>Contact Us</h2>
      <img src={contactImg} alt="Contact Us" className="page-img" />
      <p>
        We'd love to hear from you! Whether you have questions about your
        session data, need a demo, or want to explore enterprise solutions, the
        SessionSnap team is here to help.
      </p>

      <div className="contact-info">
        <p>
          <strong>Email:</strong> support@sessionsnap.io
        </p>
        <p>
          <strong>Phone:</strong> +1 (800) 123-4567
        </p>
        <p>
          <strong>Location:</strong> 123 Snap Lane, Silicon Valley, CA
        </p>
      </div>

      <form className="contact-form">
        <label>
          Name:
          <input type="text" placeholder="Your Name" />
        </label>
        <label>
          Email:
          <input type="email" placeholder="you@example.com" />
        </label>
        <label>
          Message:
          <textarea rows="4" placeholder="Tell us more..."></textarea>
        </label>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
