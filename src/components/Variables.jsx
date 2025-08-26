export default function Variables() {
  const nombre = 'Uriel'
  let valor = 5
  valor = 7

  const apellido = 'Suarez'
  const nombreCompleto = nombre + ' ' + apellido
const getSaludo = (n) => 'Hola, ' + n
  const estudiante = {
    matricula: 'A01657783',
    nombre: 'Uriel',
    edad: 21,
    direccion: { ciudad: 'CDMX', zip: 64800 }
  }

  const { nombre: nombreEst, direccion: { ciudad } } = estudiante

  return (
    <section>
      <h2>Segundo componente: Variables</h2>
      <p>Valor: {valor}</p>
      <p>Nombre completo: {nombreCompleto}</p>
      <p>{getSaludo(nombre)}</p>
      <p>Estudiante: {nombreEst} de {ciudad}</p>
    </section>
  )
}