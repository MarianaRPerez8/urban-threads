import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__col">
          <h4 className="footer__brand">URBAN THREADS</h4>
          <p className="footer__tagline">
            Redefiniendo el estilo urbano con diseños minimalistas y calidad premium.
          </p>
        </div>

        <div className="footer__col">
          <h5 className="footer__heading">ENLACES</h5>
          <ul className="footer__list">
            <li><Link to="/" className="footer__link">Inicio</Link></li>
            <li><Link to="/productos" className="footer__link">Productos</Link></li>
            <li><Link to="/contacto" className="footer__link">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h5 className="footer__heading">AYUDA</h5>
          <ul className="footer__list">
            <li><a href="#!" className="footer__link">Guía de tallas</a></li>
            <li><a href="#!" className="footer__link">Envíos</a></li>
            <li><a href="#!" className="footer__link">Devoluciones</a></li>
            <li><a href="#!" className="footer__link">FAQ</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h5 className="footer__heading">SÍGUENOS</h5>
          <div className="footer__socials">
            <a href="#!" className="footer__social" aria-label="Twitter">𝕏</a>
            <a href="#!" className="footer__social" aria-label="Pinterest">𝙋</a>
            <a href="#!" className="footer__social" aria-label="Instagram">◈</a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2024 Urban Threads. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
