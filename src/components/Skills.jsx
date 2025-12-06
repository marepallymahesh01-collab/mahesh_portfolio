import { Server, Globe, Database } from "lucide-react";
import "./Skills.css";

export default function Skills() {
  const skills = {
    backend: ["Python", "Django Framework", "RESTful APIs", "MySQL"],
    frontend: ["HTML", "CSS", "JavaScript", "Bootstrap", "Angular"],
    tools: ["Numpy", "Pandas", "Excel", "Git"],
  };

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2 className="skills-title">Technical Skills</h2>

        <div className="skills-grid">
          {/* Backend */}
          <div className="skills-card">
            <div className="skills-header">
              <Server className="backend-icon" size={28} />
              <h3>Backend</h3>
            </div>
            <div className="skills-list">
              {skills.backend.map((skill) => (
                <span key={skill} className="skill-tag backend-tag">{skill}</span>
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div className="skills-card">
            <div className="skills-header">
              <Globe className="frontend-icon" size={28} />
              <h3>Frontend</h3>
            </div>
            <div className="skills-list">
              {skills.frontend.map((skill) => (
                <span key={skill} className="skill-tag frontend-tag">{skill}</span>
              ))}
            </div>
          </div>

          {/* Tools & Data */}
          <div className="skills-card">
            <div className="skills-header">
              <Database className="tools-icon" size={28} />
              <h3>Tools & Data</h3>
            </div>
            <div className="skills-list">
              {skills.tools.map((skill) => (
                <span key={skill} className="skill-tag tools-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="languages-card">
          <h3>Languages</h3>
          <div className="languages-list">
            <span>English - Fluent</span>
            <span>Telugu - Native</span>
          </div>
        </div>
      </div>
    </section>
  );
}
