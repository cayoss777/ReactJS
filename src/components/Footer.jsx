import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {year} Tu Nombre. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
