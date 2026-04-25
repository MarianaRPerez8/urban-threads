import { useState } from 'react'
import './Contacto.css'

const camposIniciales = {
  nombre: '',
  email: '',
  asunto: '',
  mensaje: '',
}

function Contacto() {
  const [formData, setFormData] = useState(camposIniciales)
  const [enviado, setEnviado] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const validarFormulario = () => {
    const { nombre, email, asunto, mensaje } = formData
    if (!nombre.trim() || !email.trim() || !asunto.trim() || !mensaje.trim()) {
      setError('Por favor, completa todos los campos.')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Por favor, ingresa un correo electrónico válido.')
      return false
    }
    return true
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validarFormulario()) return

    const mensajeConFecha = {
      ...formData,
      fecha: new Date().toLocaleString('es-CO'),
    }

    const mensajesGuardados = JSON.parse(localStorage.getItem('urbanThreadsMensajes') || '[]')
    mensajesGuardados.push(mensajeConFecha)
    localStorage.setItem('urbanThreadsMensajes', JSON.stringify(mensajesGuardados))

    console.log('✅ Mensaje guardado en localStorage:', mensajeConFecha)

    setEnviado(true)
    setFormData(camposIniciales)
  }

  const handleNuevoMensaje = () => setEnviado(false)

  return (
    <div className="contacto">
      <div className="contacto__header">
        <h1 className="contacto__title">CONTÁCTANOS</h1>
        <p className="contacto__subtitle">¿Tienes alguna pregunta? Estamos aquí para ayudarte.</p>
      </div>

      <div className="contacto__content">
        <div className="contacto__info">
          <div className="contacto__info-item">
            <span className="contacto__info-icon">◎</span>
            <div>
              <h4>Correo</h4>
              <p>hola@urbanthreads.co</p>
            </div>
          </div>
          <div className="contacto__info-item">
            <span className="contacto__info-icon">⚡</span>
            <div>
              <h4>Horario</h4>
              <p>Lun - Vie: 9am - 6pm</p>
            </div>
          </div>
          <div className="contacto__info-item">
            <span className="contacto__info-icon">✦</span>
            <div>
              <h4>WhatsApp</h4>
              <p>+57 300 000 0000</p>
            </div>
          </div>
        </div>

        <div className="contacto__form-wrapper">
          {enviado ? (
            <div className="contacto__success">
              <span className="contacto__success-icon">✓</span>
              <h3>¡Mensaje enviado!</h3>
              <p>Tu mensaje fue guardado correctamente. Te responderemos pronto.</p>
              <button className="contacto__btn" onClick={handleNuevoMensaje}>
                ENVIAR OTRO MENSAJE
              </button>
            </div>
          ) : (
            <form className="contacto__form" onSubmit={handleSubmit} noValidate>
              <div className="contacto__field">
                <label className="contacto__label" htmlFor="nombre">NOMBRE</label>
                <input
                  className="contacto__input"
                  id="nombre"
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre completo"
                  autoComplete="name"
                />
              </div>

              <div className="contacto__field">
                <label className="contacto__label" htmlFor="email">CORREO ELECTRÓNICO</label>
                <input
                  className="contacto__input"
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="correo@ejemplo.com"
                  autoComplete="email"
                />
              </div>

              <div className="contacto__field">
                <label className="contacto__label" htmlFor="asunto">ASUNTO</label>
                <input
                  className="contacto__input"
                  id="asunto"
                  type="text"
                  name="asunto"
                  value={formData.asunto}
                  onChange={handleChange}
                  placeholder="¿En qué te podemos ayudar?"
                />
              </div>

              <div className="contacto__field">
                <label className="contacto__label" htmlFor="mensaje">MENSAJE</label>
                <textarea
                  className="contacto__input contacto__textarea"
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  placeholder="Escribe tu mensaje aquí..."
                  rows={5}
                />
              </div>

              {error && <p className="contacto__error">{error}</p>}

              <button className="contacto__btn" type="submit">
                ENVIAR MENSAJE
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Contacto
