import { useState } from 'react'
import ProductCard from '../../components/ProductCard/ProductCard'
import './Productos.css'

const productosData = [
  { id: 1, nombre: 'Hoodie Urban Classic', precio: 189000, categoria: 'Hoodies', imagen: '#2a2a2a' },
  { id: 2, nombre: 'Tee Minimal Black', precio: 89000, categoria: 'Camisetas', imagen: '#333333' },
  { id: 3, nombre: 'Jogger Street Pro', precio: 149000, categoria: 'Pantalones', imagen: '#252525' },
  { id: 4, nombre: 'Jacket Urban Edge', precio: 259000, categoria: 'Chaquetas', imagen: '#1e1e1e' },
  { id: 5, nombre: 'Tee Oversize Raw', precio: 99000, categoria: 'Camisetas', imagen: '#2d2d2d' },
  { id: 6, nombre: 'Cargo Street Pant', precio: 169000, categoria: 'Pantalones', imagen: '#222222' },
]

const categorias = ['Todos', 'Hoodies', 'Camisetas', 'Pantalones', 'Chaquetas']

function Productos() {
  const [filtroActivo, setFiltroActivo] = useState('Todos')

  const productosFiltrados = filtroActivo === 'Todos'
    ? productosData
    : productosData.filter((p) => p.categoria === filtroActivo)

  return (
    <div className="productos">
      <div className="productos__header">
        <h1 className="productos__title">NUESTRA COLECCIÓN</h1>
        <p className="productos__subtitle">Piezas exclusivas para el estilo urbano</p>
      </div>

      <div className="productos__filtros">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={`productos__filtro-btn ${filtroActivo === cat ? 'productos__filtro-btn--active' : ''}`}
            onClick={() => setFiltroActivo(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="productos__grid">
        {productosFiltrados.map((producto) => (
          <ProductCard key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  )
}

export default Productos
