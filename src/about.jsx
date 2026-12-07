import React, { useEffect, useRef } from 'react';
<<<<<<< HEAD
import aboutImg from '../imagenes/Recurso6.png';
=======
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
import './About.css';

function About() {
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
      { threshold: 0.15 }
    );

=======
          }
        });
      },
      { threshold: 0.2 } // Se activa cuando se visualiza el 20% de la sección
    );

    const elements = sectionRef.current.querySelectorAll('.reveal');
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
<<<<<<< HEAD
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
=======
    <section className="about" ref={sectionRef}>
      <div className="about__container">
        {/* Lado izquierdo: Texto */}
        <div className="about__content">
          <h2 className="about__title reveal">NOSOTROS</h2>
          <p className="about__description reveal">
            Llevamos 13 años con la meta de ayudar a los colombianos con la seguridad
            de sus autos. Nuestra pasión por los autos siempre nos ha motivado a aprender
            sobre ellos y mantenernos actualizados, es lo que nos hace una empresa única.
          </p>
        </div>

        {/* Lado derecho: Contenedor para la imagen */}
        <div className="about__image-box reveal"></div>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
      </div>
    </section>
  );
}

export default About;