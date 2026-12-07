import React, { useEffect, useRef } from 'react';
<<<<<<< HEAD
import misionImg from '../imagenes/Recurso8.png';
=======
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
import './NuestraMision.css';

function NuestraMision() {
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
      { threshold: 0.2 } // Se activa al detectar el 20% del componente en pantalla
    );

    const elements = sectionRef.current.querySelectorAll('.reveal');
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
<<<<<<< HEAD
    <section className="nuestra-mision" id="nuestra-mision" ref={sectionRef}>
=======
    <section className="nuestra-mision" ref={sectionRef}>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
      <div className="nuestra-mision__contenedor">
        {/* Lado izquierdo: Texto */}
        <div className="nuestra-mision__contenido">
          <h2 className="nuestra-mision__titulo reveal">NUESTRA MISIÓN</h2>
          <p className="nuestra-mision__descripcion reveal">
<<<<<<< HEAD
            Importar y comercializar repuestos y accesorios de calidad
            para todo tipo de vehículos, al por mayor y al detal, brindando
            soluciones integrales que unen disponibilidad de producto,
            asesoría técnica oportuna, mantenimiento e instalación
            confiable para empresas, pequeños negocios y conductores.
=======
            Proveer repuestos automotrices de alta calidad a precios competitivos,
            garantizando la disponibilidad inmediata de autopartes originales y
            homologadas para nuestros clientes. Nos comprometemos a respaldar al
            sector automotor mediante un servicio ágil, asesoría técnica especializada
            y una cadena de distribución eficiente que mantenga cada vehículo en
            movimiento con total seguridad y confianza.
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
          </p>
        </div>

        {/* Lado derecho: Imagen */}
<<<<<<< HEAD
        <div className="nuestra-mision__caja-imagen reveal">
          <img
            src={misionImg}
            alt="Asesores técnicos de Importadora Casaloma revisando autopartes en bodega"
            className="nuestra-mision__imagen"
          />
        </div>
=======
        <div className="nuestra-mision__caja-imagen reveal"></div>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
      </div>
    </section>
  );
}

export default NuestraMision;