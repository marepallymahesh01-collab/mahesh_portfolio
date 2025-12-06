import "./Project.css";

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      duration: "30 Days",
      description:
        "Developed a fully functional and responsive online store using Django as the backend framework. Designed the complete front-end interface using HTML, CSS, and Bootstrap. Implemented user authentication, product catalog, shopping cart, and secure checkout functionality.",
      tech: ["Django", "MySQL", "HTML", "CSS", "Bootstrap", "JavaScript"],
      features: [
        "User Authentication",
        "Product Management",
        "Shopping Cart",
        "Payment Integration",
        "Responsive Design",
      ],
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="projects-title">Featured Projects</h2>

        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-header">
              <h3 className="project-title">{project.title}</h3>
              <span className="project-duration">{project.duration}</span>
            </div>

            <p className="project-description">{project.description}</p>

            <h4 className="project-subtitle">Key Features:</h4>
            <div className="project-features">
              {project.features.map((feature, i) => (
                <div key={i} className="feature-item">
                  <div className="feature-dot"></div>
                  {feature}
                </div>
              ))}
            </div>

            <h4 className="project-subtitle">Technologies Used:</h4>
            <div className="project-tech">
              {project.tech.map((item) => (
                <span key={item} className="tech-tag">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
