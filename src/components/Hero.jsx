import MiBoton from "./MiBoton";
import SocialIcons from "./SocialIcons";
import "./Hero.css";

function Hero() {
  return (
    <section id="hero" className="section hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">Hola, soy</p>
          <h1>Claudio Isaias Huancahuire Bravo</h1>
          <h2 className="hero-role">Desarrollador Full Stack</h2>
          <p className="hero-description">
            Construyo aplicaciones web modernas con React, Node.js y tecnologías
            cloud. Apasionado por crear experiencias de usuario únicas y código
            limpio.
          </p>
          <div className="hero-actions">
            <MiBoton />
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-avatar-wrapper">
            <img className="hero-avatar" src="/cayos.jpeg" alt="Avatar" />
          </div>
          <SocialIcons className="hero-social" iconSize="1.4rem" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
