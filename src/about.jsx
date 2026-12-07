import React, { useEffect, useRef } from 'react';
import aboutImg from '../imagenes/Recurso6.png';
import "./about.css";

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const elements = sectionEl.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="nosotros" ref={sectionRef}>
      <div className="about__container">
        <div className="about__content">
          <h2 className="about__title reveal">NOSOTROS</h2>
          <p className="about__description reveal">
            En Importadora Casaloma entendemos que un vehículo detenido o
            mal equipado representa un riesgo o una pérdida de tiempo y
            productividad. Por eso combinamos importación directa, atención
            cercana y servicio técnico integral para que grandes empresas,
            pequeños negocios y conductores particulares cuenten con piezas
            adecuadas y un montaje bien ejecutado desde el primer día.
          </p>
        </div>

        <div className="about__image-box reveal">
          <img
            src={aboutImg}
            alt="Equipo de Importadora Casaloma en bodega"
            className="about__image"
          />
        </div>
      </div>
    </section>
  );
}

export default About;