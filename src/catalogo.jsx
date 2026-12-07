<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import heroCatalogoImg from '../imagenes/Recurso10.png';
import soporteImg1 from '../imagenes/PRODUCTO-01.png';
import soporteImg2 from '../imagenes/PRODUCTO-02.png';
import soporteImg3 from '../imagenes/PRODUCTO-03.png';
import lucesLedImg1 from '../imagenes/PRODUCTO-04.png';
import lucesLedImg2 from '../imagenes/PRODUCTO-05.png';
import lucesLedImg3 from '../imagenes/PRODUCTO-06.png';
import moduloElevaVidriosImg1 from '../imagenes/PRODUCTO-07.png';
import moduloElevaVidriosImg2 from '../imagenes/PRODUCTO-08.png';
import moduloElevaVidriosImg3 from '../imagenes/PRODUCTO-09.png';
import ppfImg1 from '../imagenes/PRODUCTO-10.png';
import ppfImg2 from '../imagenes/PRODUCTO-11.png';
import ppfImg3 from '../imagenes/PRODUCTO-12.png';
import polarizadosImg1 from '../imagenes/PRODUCTO-13.png';
import polarizadosImg2 from '../imagenes/PRODUCTO-14.png';
import polarizadosImg3 from '../imagenes/PRODUCTO-15.png';
import moduloAlarmaImg1 from '../imagenes/PRODUCTO-16.png';
import moduloAlarmaImg2 from '../imagenes/PRODUCTO-17.png';
import moduloAlarmaImg3 from '../imagenes/PRODUCTO-18.png';
import './Catalogo.css';

const imagenesSoporteBateria = [soporteImg1, soporteImg2, soporteImg3];
const imagenesLucesLed = [lucesLedImg1, lucesLedImg2, lucesLedImg3];
const imagenesModuloElevaVidrios = [
  moduloElevaVidriosImg1,
  moduloElevaVidriosImg2,
  moduloElevaVidriosImg3,
];
const imagenesPpf = [ppfImg1, ppfImg2, ppfImg3];
const imagenesPolarizados = [polarizadosImg1, polarizadosImg2, polarizadosImg3];
const imagenesModuloAlarma = [
  moduloAlarmaImg1,
  moduloAlarmaImg2,
  moduloAlarmaImg3,
];

const productosMock = [
  {
    id: 1,
    nombre: 'Soporte bateria',
    imagenes: imagenesSoporteBateria,
  },
  {
    id: 2,
    nombre: 'Luces Led',
    imagenes: imagenesLucesLed,
  },
  {
    id: 3,
    nombre: 'Modulo eleva vidrios',
    imagenes: imagenesModuloElevaVidrios,
  },
  {
    id: 4,
    nombre: 'PPF',
    imagenes: imagenesPpf,
  },
  {
    id: 5,
    nombre: 'Polarizados',
    imagenes: imagenesPolarizados,
  },
  {
    id: 6,
    nombre: 'Modulo alarma',
    imagenes: imagenesModuloAlarma,
  },
];

function ProductCard({ producto, onSelectImage }) {
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const tieneMultiplesImagenes = producto.imagenes && producto.imagenes.length > 1;

  useEffect(() => {
    if (!isHovered || !tieneMultiplesImagenes) {
      setActiveIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % producto.imagenes.length);
    }, 850);

    return () => clearInterval(interval);
  }, [isHovered, tieneMultiplesImagenes, producto.imagenes]);

  const imagenActual =
    producto.imagenes && producto.imagenes.length > 0
      ? producto.imagenes[activeIndex]
      : null;

  const handleImageClick = () => {
    if (!imagenActual || !onSelectImage) return;
    onSelectImage({
      nombre: producto.nombre,
      imagenes: producto.imagenes,
      index: activeIndex,
    });
  };

  return (
    <div
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveIndex(0);
      }}
    >
      <div
        className={`product-card__image-container ${imagenActual ? 'is-clickable' : ''}`}
        onClick={handleImageClick}
        title={imagenActual ? 'Clic para ver en grande' : undefined}
      >
        {imagenActual && (
          <img
            src={imagenActual}
            alt={`${producto.nombre} vista ${activeIndex + 1}`}
            className="product-card__image"
          />
        )}
      </div>
      <div className="product-card__info">
        <h3 className="product-card__name">{producto.nombre}</h3>
      </div>
    </div>
  );
}

function ImageModal({ modalData, onClose, onChangeIndex }) {
  useEffect(() => {
    if (!modalData) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && modalData.imagenes.length > 1) {
        onChangeIndex((prev) => (prev + 1) % modalData.imagenes.length);
      } else if (e.key === 'ArrowLeft' && modalData.imagenes.length > 1) {
        onChangeIndex(
          (prev) => (prev - 1 + modalData.imagenes.length) % modalData.imagenes.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalData, onClose, onChangeIndex]);

  if (!modalData) return null;

  const { nombre, imagenes, index } = modalData;
  const tieneVarias = imagenes && imagenes.length > 1;

  return (
    <div className="image-modal-backdrop" onClick={onClose}>
      <div className="image-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="image-modal__close"
          onClick={onClose}
          aria-label="Cerrar imagen"
        >
          ✕
        </button>

        <div className="image-modal__body">
          {tieneVarias && (
            <button
              type="button"
              className="image-modal__nav image-modal__nav--prev"
              onClick={() =>
                onChangeIndex((prev) => (prev - 1 + imagenes.length) % imagenes.length)
              }
              aria-label="Imagen anterior"
            >
              ‹
            </button>
          )}

          <img
            src={imagenes[index]}
            alt={`${nombre} vista ${index + 1}`}
            className="image-modal__img"
          />

          {tieneVarias && (
            <button
              type="button"
              className="image-modal__nav image-modal__nav--next"
              onClick={() => onChangeIndex((prev) => (prev + 1) % imagenes.length)}
              aria-label="Siguiente imagen"
            >
              ›
            </button>
          )}
        </div>

        <div className="image-modal__footer">
          <span className="image-modal__title">{nombre}</span>
          {tieneVarias && (
            <div className="image-modal__dots">
              {imagenes.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`image-modal__dot ${idx === index ? 'is-active' : ''}`}
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`Ver imagen ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
=======
import React from 'react';
import { useLocation } from 'react-router-dom';
import './Catalogo.css';

// Importación de las imágenes desde la carpeta externa "../imagenes"
import imgAromatizante from '../imagenes/aromatizante.jpg';
import imgQuitaOlores from '../imagenes/quitaolores.png';

// Generación de productos alternando las imágenes según el tipo
const productosMock = Array.from({ length: 24 }, (_, index) => {
  const esAromatizante = index % 2 === 0;
  return {
    id: index + 1,
    nombre: esAromatizante
      ? 'Aromatizante para carro Carblock'
      : 'Quitaolores para carros 500ml',
    precio: '$50.000',
    imagen: esAromatizante ? imgAromatizante : imgQuitaOlores,
  };
});
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f

function Catalogo() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get('search') || '';
<<<<<<< HEAD
  const [modalData, setModalData] = useState(null);
=======
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f

  const productosFiltrados = productosMock.filter((producto) =>
    producto.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

<<<<<<< HEAD
  const handleSelectImage = (data) => {
    setModalData(data);
  };

  const handleCloseModal = () => {
    setModalData(null);
  };

  const handleChangeIndex = (updater) => {
    setModalData((prev) => {
      if (!prev) return null;
      const nextIndex =
        typeof updater === 'function' ? updater(prev.index) : updater;
      return { ...prev, index: nextIndex };
    });
  };

  return (
    <div className="catalogo-page">
      <section
        className="catalogo-hero"
        style={{ '--catalogo-hero-bg': `url("${heroCatalogoImg}")` }}
      >
=======
  return (
    <div className="catalogo-page">
      <section className="catalogo-hero">
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
        <div className="catalogo-hero__content">
          <h1 className="catalogo-hero__title">
            CATÁLOGO DE<br />PRODUCTOS
          </h1>
          <p className="catalogo-hero__description">
<<<<<<< HEAD
            Encuentra repuestos y accesorios importados para
            todo tipo de vehículos. Compra al por mayor o al detal
            con asesoría especializada, servicio de instalación y
            mantenimiento respaldado.
          </p>
          <a
            href="https://wa.me/573183839056"
=======
            Explora nuestra amplia variedad de autopartes y componentes importados de la más alta calidad. Filtra por marca, modelo o categoría para encontrar la pieza exacta que tu vehículo necesita con entrega rápida y garantía.
          </p>
          <a
            href="https://wa.me/573856693012"
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
            target="_blank"
            rel="noopener noreferrer"
            className="catalogo-hero__btn"
          >
<<<<<<< HEAD
            CONTACTANOS
=======
            CONTÁCTANOS
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
          </a>
        </div>
      </section>

      <section className="catalogo-container">
        <div className="products-grid">
          {productosFiltrados.length > 0 ? (
            productosFiltrados.map((producto) => (
<<<<<<< HEAD
              <ProductCard
                key={producto.id}
                producto={producto}
                onSelectImage={handleSelectImage}
              />
            ))
          ) : (
            <p className="catalogo-empty">
              No se encontraron productos que coincidan con "{searchQuery}".
            </p>
          )}
        </div>
      </section>

      <ImageModal
        modalData={modalData}
        onClose={handleCloseModal}
        onChangeIndex={handleChangeIndex}
      />
=======
              <div key={producto.id} className="product-card">
                <div className="product-card__image-container">
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="product-card__image"
                  />
                </div>
                <div className="product-card__info">
                  <h3 className="product-card__name">{producto.nombre}</h3>
                  <span className="product-card__price">{producto.precio}</span>
                </div>
              </div>
            ))
          ) : (
            <p>No se encontraron productos que coincidan con "{searchQuery}".</p>
          )}
        </div>
      </section>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
    </div>
  );
}

export default Catalogo;