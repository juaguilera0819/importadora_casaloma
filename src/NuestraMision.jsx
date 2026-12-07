import React, { useEffect, useRef } from 'react';
import misionImg from '../imagenes/Recurso8.png';
import './NuestraMision.css';

function NuestraMision() {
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
    <section className="nuestra-mision" id="nuestra-mision" ref={sectionRef}>
      <div className="nuestra-mision__contenedor">
        {/* Lado izquierdo: Texto */}
        <div className="nuestra-mision__contenido">
          <h2 className="nuestra-mision__titulo reveal">NUESTRA MISIÓN</h2>
          <p className="nuestra-mision__descripcion reveal">
            Importar y comercializar repuestos y accesorios de calidad
            para todo tipo de vehículos, al por mayor y al detal, brindando
            soluciones integrales que unen disponibilidad de producto,
            asesoría técnica oportuna, mantenimiento e instalación
            confiable para empresas, pequeños negocios y conductores.
          </p>
        </div>

        {/* Lado derecho: Imagen */}
        <div className="nuestra-mision__caja-imagen reveal">
          <img
            src={misionImg}
            alt="Asesores técnicos de Importadora Casaloma revisando autopartes en bodega"
            className="nuestra-mision__imagen"
          />
        </div>
      </div>
    </section>
  );
}

export default NuestraMision;