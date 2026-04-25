import { Link } from 'react-router-dom'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">
          ESTILO URBANO<br />
          <span className="hero__title--accent">REDEFINIDO</span>
        </h1>
        <p className="hero__subtitle">
          Descubre nuestra colección exclusiva de ropa urbana minimalista
        </p>
        <Link to="/productos" className="hero__btn">
          EXPLORAR COLECCIÓN
        </Link>
      </div>
    </section>
  )
}

export default Hero
