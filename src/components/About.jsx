import "./About.css";

function About() {
  return (
    <section id="about" className="section about-section">
      <h2 className="section-title">Sobre Mí</h2>
      <div className="about-content">
        <div className="about-card">
          <i className="fas fa-code about-icon"></i>
          <h3>Desarrollo Web</h3>
          <p>
            Experiencia en React, Node.js y bases de datos relacionales y no
            relacionales. Enfoque en código mantenible y buenas prácticas.
          </p>
        </div>
        <div className="about-card">
          <i className="fas fa-paint-brush about-icon"></i>
          <h3>Diseño UI/UX</h3>
          <p>
            Interfaces limpias y accesibles con atención al detalle. Diseño
            responsive y experiencias consistentes en todos los dispositivos.
          </p>
        </div>
        <div className="about-card">
          <i className="fas fa-cloud about-icon"></i>
          <h3>Cloud & DevOps</h3>
          <p>
            Despliegues en entornos cloud, integración continua y
            automatización de procesos con herramientas modernas.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
