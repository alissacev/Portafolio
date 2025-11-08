import React from "react";
import "../App.css";

const About = () => {
  return (
    <section id="about">
      <h2 className="section-title">✦ About Me ✦</h2>

      <div className="about-container">
        <div className="about-text">
          <h1>Hello!</h1>
        </div>

        <div className="about-photo">
         
          <img
            src="/yo.jpeg"   
            alt="Alisson Acevedo"
            className="about-image"
          />

          <p>
            ¡Hola! Soy Alisson y me apasiona el diseño.<br /><br />
            Actualmente, me encuentro estudiando un técnico en diseño gráfico, pero sueño con
            especializarme en diseño web y mi principal objetivo es poder desarrollar mis habilidades
            creativas a mayor escala en una empresa de diseño web.<br /><br />
            Me apasiona la fotografía y seguir aprendiendo de las personas que me rodean. Me gusta
            mucho escuchar música, desenvolverme en público y poder desarrollar nuevas habilidades
            en distintas áreas de mi interés.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
