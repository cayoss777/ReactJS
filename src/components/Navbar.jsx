import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'system';
  });

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'system') {
      html.classList.remove('light', 'dark');
      localStorage.removeItem('theme');
    } else {
      html.classList.remove('light', 'dark');
      html.classList.add(theme);
      localStorage.setItem('theme', theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      if (prev === 'system') return 'dark';
      if (prev === 'dark') return 'light';
      return 'system';
    });
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <a href="#hero" className="logo" onClick={closeMenu}>
            <h1>Web con React</h1>
          </a>

          <div className="desktop-links">
            <a href="#hero">Inicio</a>
            <a href="#about">Sobre mí</a>
            <a href="#projects">Proyectos</a>
            <a href="#contact">Contacto</a>
          </div>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} title={`Theme: ${theme}`}>
              {theme === 'dark' ? <i className="fas fa-moon"></i> : theme === 'light' ? <i className="fas fa-sun"></i> : <i className="fas fa-desktop"></i>}
            </button>
            <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="mobile-menu">
            <a href="#hero" onClick={closeMenu}>Inicio</a>
            <a href="#about" onClick={closeMenu}>Sobre mí</a>
            <a href="#projects" onClick={closeMenu}>Proyectos</a>
            <a href="#contact" onClick={closeMenu}>Contacto</a>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
