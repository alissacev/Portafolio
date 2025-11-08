import React from "react";
import "../App.css";

const Education = () => {
  const education = [
    {
      title: "Universidad Tecnológica de El Salvador",
      year: "2026 - Present",
      desc: "Técnico en Diseño Gráfico",
    },
    {
      title: "Complejo Educativo René Toruño Steiner",
      year: "2024 - 2025",
      desc: "Bachillerato general",
    },
    {
      title: "Programa Empresarial ¡Supérate!",
      year: "2023 - 2025",
      desc: "Centro ¡Supérate! Hilasal",
    },
  ];

  return (
    <section id="education">
      <h2 className="section-title">✦ Education ✦</h2>
      <div className="cards-container">
        {education.map((item, index) => (
          <div key={index} className="card">
            <h3>{item.title}</h3>
            <p>{item.year}</p>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
