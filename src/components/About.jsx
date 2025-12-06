import { Code, Globe, Database } from "lucide-react";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>

        <div className="about-content">
          <p>
            I'm a motivated Computer Science graduate with a passion for creating impactful web
            applications. With a strong foundation in Python and Django, I specialize in building
            scalable backend systems and responsive front-end interfaces.
          </p>

          <p>
            Known for my quick learning ability and problem-solving skills, I thrive in collaborative
            environments. My approach combines technical expertise with a user-centric mindset to deliver
            solutions that make a difference.
          </p>

          <div className="skills-grid">
            <div className="skill-card">
              <Code className="skill-icon code-icon" size={32} />
              <h3>Clean Code</h3>
              <p>Writing maintainable, efficient code</p>
            </div>

            <div className="skill-card">
              <Globe className="skill-icon globe-icon" size={32} />
              <h3>Responsive Design</h3>
              <p>Mobile-first approach</p>
            </div>

            <div className="skill-card">
              <Database className="skill-icon database-icon" size={32} />
              <h3>Backend Systems</h3>
              <p>Scalable architectures</p>
            </div>
          </div>
        </div>

        {/* Education Section */}
        {/* <div className="education-section">
          <h3>Education</h3>

          <div className="education-list">
            <div className="education-item cyan-border">
              <h4>Bachelor of Science in Computer Science</h4>
              <p className="school">Sadhana Degree College, Nagarkurnol</p>
              <p className="university">Affiliated to Palamuru University | 2023</p>
              <p className="grade">Grade: 7.03/10</p>
            </div>

            <div className="education-item blue-border">
              <h4>12th Standard</h4>
              <p className="school">CBS English Medium | 2020</p>
              <p className="grade">Grade: 65-69.9%</p>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
