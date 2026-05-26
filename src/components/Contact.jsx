import SocialIcons from "./SocialIcons";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <h2 className="section-title">Contacto</h2>
      <div className="contact-content">
        <p className="contact-intro">
          ¿Tienes un proyecto en mente o quieres colaborar? Estoy abierto a
          nuevas oportunidades. No dudes en escribirme.
        </p>
        <a href="mailto:tu@email.com" className="contact-email">
          <i className="fas fa-envelope"></i>
          tu@email.com
        </a>
        <SocialIcons iconSize="1.6rem" />
      </div>
    </section>
  );
}

export default Contact;
