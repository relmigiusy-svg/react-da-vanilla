export default function Card({
  titolo,
  autore,
  tags = [],
  prezzo = 0,
  novita = false,
}) {
  // Considera gratuito qualsiasi prezzo assente, uguale a zero o negativo
  const eGratis = !prezzo || prezzo <= 0;

  return (
    <article className="card-corso">
      {novita === true && <span className="badge-nuovo">Nuovo</span>}
      <h2>{titolo}</h2>
      <p className="docente">con {autore}</p>
      <ul className="dettagli">
        {/* Ogni etichetta è unica nella card, quindi la usiamo come key al posto dell'indice */}
        {tags.map((etichetta) => (
          <li key={etichetta}>{etichetta}</li>
        ))}
      </ul>
      <p className={eGratis ? 'prezzo prezzo-gratis' : 'prezzo'}>
        {eGratis ? 'Gratis' : `${prezzo} €`}
      </p>
    </article>
  );
}
