import React, { useEffect, useRef } from 'react';
import equipoImg from '../imagenes/Recurso7.png';
import './QuienesSomos.css';

function QuienesSomos() {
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
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="quienes-somos" id="quienes-somos" ref={sectionRef}>
      <div className="quienes-somos__contenedor">
        {/* Lado izquierdo: Imagen */}
        <div className="quienes-somos__caja-imagen reveal">
          <img
            src={equipoImg}
            alt="Equipo de Importadora Casaloma en bodega"
            className="quienes-somos__imagen"
          />
        </div>

        {/* Lado derecho: Texto */}
        <div className="quienes-somos__contenido">
          <h2 className="quienes-somos__titulo reveal">¿QUIENES SOMOS?</h2>
          <p className="quienes-somos__descripcion reveal">
            Somos un equipo especializado en el abastecimiento, la asesoría
            técnica y el respaldo mecánico y estético para el sector automotor.
            Trabajamos con un portafolio importado de repuestos y accesorios
            para distintos tipos de vehículos, ofreciendo soluciones confiables
            tanto para compras al por mayor como al detal, respaldadas por
            instalación y mantenimiento en regla.
          </p>
        </div>
      </div>

      {/* Línea divisora horizontal */}
      <div className="quienes-somos__divisor reveal"></div>
    </section>
  );
}

export default QuienesSomos;