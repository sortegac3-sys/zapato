import Navbar from './componentes/Navbar'
import Hero from './componentes/Hero'
import Card from './componentes/Cards'
import Footer from './componentes/Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="cards-container">

        <Card
          titulo="React"
          descripcion="Biblioteca para crear interfaces dinámicas."
        />

        <Card
          titulo="JSX"
          descripcion="Permite escribir HTML dentro de JavaScript."
        />

        <Card
          titulo="Componentes"
          descripcion="Partes reutilizables de una aplicación."
        />

      </div>
      <Footer />
    </>
  )
}

export default App
