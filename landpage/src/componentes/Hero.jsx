import { useState } from 'react'

function Hero() {

  const mensajes = [
    'Bienvenido a React',
    'Aprendiendo componentes',
    'Usando eventos dinámicos',
    'React actualiza la interfaz automáticamente al guardar cambios',
    'React es genial para crear aplicaciones interactivas'
  ]

  const [indice, setIndice] = useState(0)

  const [mostrarInfo, setMostrarInfo] = useState(false)

  function cambiarMensaje() {

    const siguienteIndice = (indice + 1) % mensajes.length

    setIndice(siguienteIndice)
  }

  function toggleInfo() {
    setMostrarInfo(!mostrarInfo)
  }

  return (
    <section className="hero">

      <h1>{mensajes[indice]}</h1>

      <p>
        Esta landing page fue creada con React.
      </p>

      <button onClick={cambiarMensaje}>
        Cambiar mensaje
      </button>

      <button onClick={toggleInfo}>
        Mostrar información
      </button>

      {mostrarInfo && (
        <p>
          React permite crear interfaces dinámicas usando componentes.
        </p>
      )}

    </section>
  )
}

export default Hero