// Versión del taller: toda la información es estática dentro del componente
function TarjetaFija() {
  const nombre = 'Ana Pérez'
  const profesion = 'Desarrolladora Web'
  const mensaje = '¡Bienvenido a mi tarjeta de presentación!'

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', width: '300px', textAlign: 'center', margin: '0 auto', borderRadius: '8px', background: '#fff' }}>
      {/* JSX deja meter variables con llaves {} */}
      <h2>{nombre}</h2>
      <h4>{profesion}</h4>
      <p>{mensaje}</p>
    </div>
  )
}

export default TarjetaFija
