import React from "react";
import "../App.css";

const Skills = () => {
  const left = ["English (Intermediate)", "Figma", "Adobe Illustrator", "Adobe XD", "Excel", "Power BI"];
  const right = ["Organization", "Assertive Communication", "Proactivity", "Leadership", "Teamwork"];

  return (
    <section id="skills">
      <h2 className="section-title">✦ Skills ✦</h2>
      <div className="skills-container">
        <div className="skills-list">
          {left.map((skill, i) => (
            <div key={i} className="card">{skill}</div>
          ))}
        </div>
        <div className="skills-list">
          {right.map((skill, i) => (
            <div key={i} className="card">{skill}</div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
