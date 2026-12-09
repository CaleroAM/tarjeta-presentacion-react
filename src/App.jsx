import Tarjeta from './Tarjeta'
import TarjetaFija from './TarjetaFija'

// datos de las tarjetas extra
const personas = [
  {
    nombre: 'Luis Ramírez',
    profesion: 'Diseñador UX',
    mensaje: 'Me encanta hacer que las apps sean fáciles de usar.',
    color: '#00b894',
    habilidades: ['Figma', 'Prototipos', 'Entrevistas'],
  },
  {
    nombre: 'Sofía Torres',
    profesion: 'Estudiante de Frontend',
    mensaje: 'Aprendiendo React paso a paso 🚀',
    color: '#e17055',
    habilidades: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    nombre: 'Carlos Méndez',
    profesion: 'Backend Developer',
    mensaje: 'Las APIs son lo mío, pero ahora me animé con el front.',
    color: '#0984e3',
    habilidades: ['Node', 'Express', 'SQL'],
  },
]

function App() {
  return (
    <main>
      <h1>Tarjeta de Presentación</h1>

      <section>
        <h3 className="subtitulo">La del taller (datos fijos)</h3>
        <TarjetaFija />
      </section>

      <section>
        <h3 className="subtitulo">Mi versión con props</h3>
        <div className="grid">
          {personas.map((p) => (
            <Tarjeta key={p.nombre} {...p} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
