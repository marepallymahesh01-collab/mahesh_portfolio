import "./Hero.css"; 
import { Phone, Mail, Github, Linkedin } from "lucide-react";
import heroImage from "../assets/mahesh.png"; 

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Left Side: Text */}
        <div className="hero-left">
          <div className="hero-avatar">MM</div>

          <h1 className="hero-title">Marepally Mahesh</h1>

          <p className="hero-subtitle">
            Python Developer | Django Specialist
          </p>

          <div className="hero-icons">
            <Phone className="hero-icon" />
            <Mail className="hero-icon" />
            <Github className="hero-icon" />
            <Linkedin className="hero-icon" />
          </div>
        </div>

        {/* Right Side: Image */}
       <div className="hero-right">
          <img src={heroImage} alt="Hero" className="hero-image" />
        </div>

      </div>
    </section>
  );
}
