import React from "react";
import "../App.css";

const Certifications = () => {
  const certs = [
    {
      title: "Microsoft Most Excel",
      year: "2024",
      img: "/excel-cert.png", 
    },
    {
      title: "JavaScript Certification (ITS)",
      year: "2025",
      img: "/js-cert.png", 
    },
  ];

  return (
    <section id="certifications">
      <h2 className="section-title">✦ Certifications ✦</h2>
      <div className="cards-container">
        {certs.map((c, i) => (
          <div key={i} className="card cert-card">
            {/* 🔹 Aquí agregamos la imagen sin cambiar nada más */}
            <img
              src={c.img}
              alt={c.title}
              className="cert-image"
            />
            <h3>{c.title}</h3>
            <p>{c.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
