import React from 'react';
<<<<<<< HEAD
import { Link } from 'react-router-dom';
import './Footer.css';
import logoImg from '../imagenes/LOGO.png';
=======
import './Footer.css';
import logoImg from '../imagenes/logo.png'; // Asegúrate de vincular tu imagen de logo
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        {/* Lado izquierdo */}
        <div className="site-footer__brand">
<<<<<<< HEAD
          <Link to="/" className="site-footer__logo">
=======
          <a href="/" className="site-footer__logo">
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
            <img
              src={logoImg}
              alt="Importadora Casaloma"
              className="site-footer__logo-img"
            />
<<<<<<< HEAD
          </Link>
          <p className="site-footer__description">
            Soluciones automotrices al por mayor y al detal
            para empresas, negocios y conductores.
            Respaldamos cada repuesto y accesorio con
            asesoría técnica, mantenimiento e instalación.
=======
          </a>
          <p className="site-footer__description">
            Con más de 20 años de presencia en el mercado colombiano, Mundial de Repuestos se ha posicionado como una de las principales compañías autopartistas del país.
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
          </p>
        </div>

        {/* Línea divisora */}
        <div className="site-footer__divider"></div>

        {/* Lado derecho */}
        <div className="site-footer__contact">
          <h3 className="site-footer__title">CONTACTO</h3>
          <ul className="site-footer__list">
            <li>
              <a
<<<<<<< HEAD
                href="https://wa.me/573183839056"
=======
                href="https://wa.me/573856693012"
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__link"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
<<<<<<< HEAD
                <span>(+57) 318 383 90 56</span>
=======
                <span>(+57) 385 669 30 12</span>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
              </a>
            </li>
            <li>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
<<<<<<< HEAD
              <span>@importadoracasaloma</span>
=======
              <span>@importcasaloma</span>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
            </li>
            <li>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
              </svg>
<<<<<<< HEAD
              <span>@importadoracasaloma</span>
            </li>
            <li>
              <a
                href="mailto:imoportadoracasaioma@gmail.com"
                className="site-footer__link"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>importadoracasaloma@gmail.com</span>
              </a>
=======
              <span>@importcasaloma</span>
            </li>
            <li>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <span>ventas@importcasaloma.com</span>
>>>>>>> a681035d4b5d5088c824be9e6f87ee4c1f10338f
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;