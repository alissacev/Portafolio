import React from "react";
import "../App.css";

const Projects = () => {
  const projects = [
    {
      name: "Medical Care",
      img: "/medicalcare.png", // 🔹 Logo del proyecto
      link: "https://www.figma.com/design/xkHQzxUEHrhMm88KTSvsBi/Medical-Care?node-id=0-1&p=f&t=jogTO3FJneKqvJLX-0",
    },
    {
      name: "InnVate",
      img: "/InnVate (1).png", // 🔹 Logo del proyecto
      link: "https://www.figma.com/design/xqjaEBK3nvBfpXhmHk1fcY/InnVate?t=jtPSAEWPfoOKGcaT-0",
    },
    {
      name: "IonSpark",
      img: "/IS.png", // 🔹 Logo del proyecto
      link: "https://www.figma.com/design/uU5n1XdfUU3tLh5q2TTb16/IonSpark?t=MYmVTIBMOZaCEbHW-0",
    },
  ];

  return (
    <section id="projects">
      <h2 className="section-title">✦ Projects ✦</h2>
      <div className="cards-container">
        {projects.map((project, index) => (
          <div key={index} className="card project-card">
            {/* 🔹 Aquí agregamos las imágenes */}
            <img
              src={project.img}
              alt={project.name}
              className="project-logo"
            />
            <h3>{project.name}</h3>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="button"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
