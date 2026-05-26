import "./Projects.css";

const projects = [
  {
    title: "Proyecto Uno",
    description:
      "Aplicación web full stack con autenticación, panel de administración y reportes en tiempo real.",
    tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    icon: "fas fa-chart-line",
  },
  {
    title: "Proyecto Dos",
    description:
      "E-commerce con carrito de compras, pasarela de pago integrada y panel de inventario.",
    tags: ["React", "Express", "PostgreSQL", "Stripe"],
    icon: "fas fa-store",
  },
  {
    title: "Proyecto Tres",
    description:
      "Plataforma de gestión de tareas con tablero Kanban, colaboración en equipo y notificaciones.",
    tags: ["React", "Firebase", "Tailwind", "DnD"],
    icon: "fas fa-tasks",
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <h2 className="section-title">Proyectos</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article key={index} className="project-card">
            <div className="project-icon-wrapper">
              <i className={`${project.icon} project-icon`}></i>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
