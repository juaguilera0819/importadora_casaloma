import React, { useEffect, useRef } from 'react';
import './Servicios.css';
<<<<<<< HEAD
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
=======
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f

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
<<<<<<< HEAD
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal') || [];
=======
      { threshold: 0.15 } // Se activa cuando se ve el 15% de la sección
    );

    const elements = sectionRef.current.querySelectorAll('.reveal');
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
<<<<<<< HEAD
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
=======
    <section className="services" ref={sectionRef}>
      <div className="services__container">
        <h2 className="services__title reveal">NUESTROS SERVICIOS</h2>
        <p className="services__description reveal">
          En IMPORTADORA CASALOMA nos hemos convertido en la opción de confianza para los conductores
          que se conforman con nada menos que una atención y calidad excepcionales.
        </p>

        {/* Grid de las 3 tarjetas */}
        <div className="services__grid">
          <div className="services__card reveal"></div>
          <div className="services__card reveal"></div>
          <div className="services__card reveal"></div>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
        </div>
      </div>
    </section>
  );
}

export default Services;