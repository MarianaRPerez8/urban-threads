import './Features.css'

const featuresData = [
  {
    id: 1,
    icon: '✦',
    title: 'DISEÑO ÚNICO',
    description: 'Piezas exclusivas con estética urbana y minimalista',
  },
  {
    id: 2,
    icon: '◎',
    title: 'CALIDAD PREMIUM',
    description: 'Materiales de alta calidad para máxima durabilidad',
  },
  {
    id: 3,
    icon: '⚡',
    title: 'ENVÍO RÁPIDO',
    description: 'Entrega express en 24-48 horas',
  },
]

function Features() {
  return (
    <section className="features">
      <div className="features__container">
        {featuresData.map((feature) => (
          <div key={feature.id} className="feature-card">
            <div className="feature-card__icon">{feature.icon}</div>
            <h3 className="feature-card__title">{feature.title}</h3>
            <p className="feature-card__description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
