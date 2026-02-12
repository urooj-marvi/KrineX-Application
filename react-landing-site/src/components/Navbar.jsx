import { useState } from 'react';
import './Navbar.css';

const Navbar = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h2>🔋 KRINIX</h2>
        </div>
        
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="navbar-link">Home</a>
          <a href="#about" className="navbar-link">About Us</a>
          <a href="#testimonials" className="navbar-link">Testimonials</a>
        </div>

        <div className="navbar-buttons">
          <button className="btn btn-login" onClick={() => onNavigate('login')}>Login</button>
          <button className="btn btn-register" onClick={() => onNavigate('register')}>Register</button>
        </div>

        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
