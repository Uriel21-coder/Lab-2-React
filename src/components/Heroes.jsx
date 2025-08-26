import { getHeroeById, getHeroesByOwner } from '../data/heroes';

export default function Heroes() {
  const heroe2 = getHeroeById(2);           
  const marvel = getHeroesByOwner('Marvel') || [];
  const dc     = getHeroesByOwner('DC') || [];

  return (
    <section>
      <h2>Tercer componente: Heroes</h2>

      <h3>Heroe con id=2</h3>
      <p>{heroe2?.name || '(no encontrado)'} — {heroe2?.owner || '?'}</p>

      <h3>Heroes Marvel</h3>
      <ul>
        {marvel.map((h) => <li key={h.id}>{h.name}</li>)}
      </ul>

      <h3>Heroes DC</h3>
      <ul>
        {dc.map((h) => <li key={h.id}>{h.name}</li>)}
      </ul>
    </section>
  );
}