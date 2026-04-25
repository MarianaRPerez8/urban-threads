import './ProductCard.css'

function ProductCard({ producto }) {
  const { nombre, precio, categoria, imagen } = producto

  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        <div className="product-card__image" style={{ backgroundColor: imagen }}>
          <span className="product-card__placeholder">UT</span>
        </div>
        <div className="product-card__overlay">
          <button className="product-card__btn">VER DETALLES</button>
        </div>
      </div>
      <div className="product-card__info">
        <span className="product-card__categoria">{categoria}</span>
        <h3 className="product-card__nombre">{nombre}</h3>
        <p className="product-card__precio">${precio.toLocaleString('es-CO')}</p>
      </div>
    </div>
  )
}

export default ProductCard
