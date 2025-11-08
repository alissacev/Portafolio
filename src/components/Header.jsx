import React from "react";
import "../App.css";
import { FaLinkedin, FaBriefcase, FaFileDownload } from "react-icons/fa";

const Header = () => {
  return (
    <header className="hero-section">
      {/* 🔹 Texto principal más grande */}
      <h1 className="hero-title">PORTFOLIO</h1>
      <h2 className="hero-name">Alisson Acevedo</h2>

      <div className="hero-icons">
        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/alisson-acevedo-a15a24253/"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
        >
          <FaLinkedin />
        </a>

        {/* Computrabajo */}
        <a
          href="https://candidato.sv.computrabajo.com/candidate/home?idapp=3&f=FEE939887FF3D46C&idapp=3&f=FEE939887FF3D46C"
          target="_blank"
          rel="noreferrer"
          title="Computrabajo"
        >
          <FaBriefcase />
        </a>

        {/* Descargar CV */}
        <a
          href="/cv-alisson-acevedo.pdf"
          download
          title="Download CV"
        >
          <FaFileDownload />
        </a>
      </div>
    </header>
  );
};

export default Header;
