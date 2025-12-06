import "./Contact.css";
import { Phone, Mail, MapPin, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Get In Touch</h2>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-card">
            <h3 className="contact-subtitle">Contact Information</h3>

            <div className="contact-info">
              <a href="tel:+917995481952" className="contact-item">
                <Phone className="contact-icon" size={24} />
                <span>+91 7995481952</span>
              </a>

              <a href="mailto:marepallymahesh01@gmail.com" className="contact-item">
                <Mail className="contact-icon" size={24} />
                <span>marepallymahesh01@gmail.com</span>
              </a>

              <div className="contact-item">
                <MapPin className="contact-icon" size={24} />
                <span>Hyderabad, India</span>
              </div>
            </div>

            <div className="contact-social">
              <h4 className="contact-social-title">Connect With Me</h4>
              <div className="contact-social-links">
                <a href="https://github.com/marepallymahesh01" className="social-link">
                  <Github size={24} />
                </a>
                <a href="www.linkedin.com/in/marepally-mahesh-0885112b7Vanity URL name" className="social-link">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-card">
            <h3 className="contact-subtitle">Send a Message</h3>

            <form className="contact-form">
              <input type="text" placeholder="Your Name" className="contact-input" />
              <input type="email" placeholder="Your Email" className="contact-input" />
              <textarea placeholder="Your Message" rows="4" className="contact-input"></textarea>
              <button type="submit" className="contact-button">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
