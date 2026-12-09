// Componente de la tarjeta. Primero la hice con datos fijos como en el taller
// y luego la cambié para que reciba la información por props y poder reutilizarla.
function Tarjeta({ nombre, profesion, mensaje, color = '#6c5ce7', habilidades = [] }) {
  // las iniciales salen del nombre, ej. "Ana Pérez" -> "AP"
  const iniciales = nombre
    .split(' ')
    .map((palabra) => palabra[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="tarjeta" style={{ borderTopColor: color }}>
      <div className="avatar" style={{ background: color }}>{iniciales}</div>
      <h2>{nombre}</h2>
      <h4>{profesion}</h4>
      <p>{mensaje}</p>
      {habilidades.length > 0 && (
        <ul className="habilidades">
          {habilidades.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Tarjeta
