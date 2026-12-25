
function Projects() {
  const projects = [
    {
      name: "Ice Cream Parlour Management System",
      type: "BCS Final Year Project",
      technology: "C# | SQL Server",
      description:
        "Developing an Ice Cream Parlour Management System to simplify and manage daily parlour operations. The system is designed to manage ice cream products, customer details, orders, billing, and sales records efficiently.",
      features: [
        "Product and Menu Management",
        "Customer Management",
        "Order Processing",
        "Billing and Invoice Management",
        "Sales Record Management",
        "SQL Server Database Integration"
      ]
    },
    {
      name: "College Website",
      type: "Web Development Project",
      technology: "HTML | CSS | React.Js",
      description:
        "Created a user-friendly Vivekanand College webpage with chatbot and Google Maps integration.",
      features: [
        "Responsive Web Design",
        "Chatbot Integration",
        "Google Maps Integration"
      ]
    },
    {
      name: "Personal Portfolio Website",
      type: "Personal Project",
      technology: "React.js | JavaScript | CSS",
      description:
        "A personal portfolio website showcasing my education, technical skills, experience, career goals, and projects.",
      features: [
        "Responsive Design",
        "Dark and Light Mode",
        "Animated UI",
        "Projects Showcase"
      ]
    }
  ];

  return (
    <section className="page-section">
      <p className="welcome">WHAT I HAVE BUILT</p>

      <h1>
        My <span>Projects</span>
      </h1>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.name}>
            <h2>{project.name}</h2>

            <p><strong>{project.type}</strong></p>

            <p>
              <strong>Technologies:</strong> {project.technology}
            </p>

            <p>{project.description}</p>

            <h3>Key Features</h3>

            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
