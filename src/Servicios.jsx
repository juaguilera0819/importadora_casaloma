import React, { useEffect, useRef } from 'react';
import './servicios.css';
import asesoríaImg from '../imagenes/Recurso5.png';
import instalacionImg from '../imagenes/Recurso4.png';
import mantenimientoImg from '../imagenes/Recurso3.png';

const SERVICIOS_DATA = [
  {
    id: 'asesoria',
    titulo: 'Asesoría\nEspecializada',
    descripcion:
      'Orientación para elegir el repuesto o accesorio adecuado según tu vehículo, uso y volumen de compra.',
    imagen: asesoríaImg,
    alt: 'Asesoría especializada en repuestos y accesorios automotrices',
  },
  {
    id: 'instalacion',
    titulo: 'Instalación',
    descripcion:
      'Montaje y ajuste profesional de los productos comercializados para un funcionamiento confiable desde el primer día.',
    imagen: instalacionImg,
    alt: 'Instalación profesional de piezas automotrices',
  },
  {
    id: 'mantenimiento',
    titulo: 'Mantenimiento',
    descripcion:
      'Revisión, ajuste y conservación de los sistemas o accesorios instalados para prolongar su vida útil.',
    imagen: mantenimientoImg,
    alt: 'Mantenimiento y revisión de sistemas automotrices',
  },
];

function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal') || [];
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="servicios" ref={sectionRef}>
      <div className="services__container">
        <h2 className="services__title reveal">NUESTROS SERVICIOS</h2>
        <p className="services__description reveal">
          Soluciones automotrices completas con repuestos y accesorios importados
          al por mayor y al detal, respaldadas por asesoría, instalación y mantenimiento.
        </p>

        <div className="services__grid">
          {SERVICIOS_DATA.map((servicio) => (
            <article className="services__card reveal" key={servicio.id}>
              <div className="services__image-box">
                <img
                  src={servicio.imagen}
                  alt={servicio.alt}
                  className="services__image"
                />
              </div>
              <h3 className="services__card-title">{servicio.titulo}</h3>
              <p className="services__card-text">{servicio.descripcion}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;