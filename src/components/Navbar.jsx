import React, { useState } from "react";
import "../App.css";
import { FaBars } from "react-icons/fa"; // ícono del menú

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">Alisson Acevedo</div>

      {/* Botón del menú hamburguesa */}
      <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
        <FaBars />
      </div>

      {/* Links del menú */}
      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li><a href="#about">About Me</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certifications">Certifications</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
