import React, { useEffect, useRef } from 'react';
<<<<<<< HEAD
import equipoImg from '../imagenes/Recurso7.png';
=======
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
import './QuienesSomos.css';

function QuienesSomos() {
  const sectionRef = useRef(null);

  useEffect(() => {
<<<<<<< HEAD
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const elements = sectionEl.querySelectorAll('.reveal');

=======
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
<<<<<<< HEAD
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

=======
          }
        });
      },
      { threshold: 0.2 } // Se activa al visualizar el 20% del contenedor
    );

    const elements = sectionRef.current.querySelectorAll('.reveal');
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
<<<<<<< HEAD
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
=======
    <section className="quienes-somos" ref={sectionRef}>
      <div className="quienes-somos__contenedor">
        {/* Lado izquierdo: Imagen */}
        <div className="quienes-somos__caja-imagen reveal"></div>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f

        {/* Lado derecho: Texto */}
        <div className="quienes-somos__contenido">
          <h2 className="quienes-somos__titulo reveal">¿QUIENES SOMOS?</h2>
          <p className="quienes-somos__descripcion reveal">
<<<<<<< HEAD
            Somos un equipo especializado en el abastecimiento, la asesoría
            técnica y el respaldo mecánico y estético para el sector automotor.
            Trabajamos con un portafolio importado de repuestos y accesorios
            para distintos tipos de vehículos, ofreciendo soluciones confiables
            tanto para compras al por mayor como al detal, respaldadas por
            instalación y mantenimiento en regla.
=======
            Somos más que un servicio de reparación y reemplazo de parabrisas - somos un equipo dedicado y apasionado por garantizar su seguridad y comodidad en la carretera.
          </p>
          <p className="quienes-somos__descripcion reveal">
            Situado en Bogotá, nos especializamos en ofrecer soluciones de alta calidad, fiables y eficientes de vidrio de automóviles adaptados a sus necesidades.
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
          </p>
        </div>
      </div>

      {/* Línea divisora horizontal */}
      <div className="quienes-somos__divisor reveal"></div>
    </section>
  );
}

export default QuienesSomos;