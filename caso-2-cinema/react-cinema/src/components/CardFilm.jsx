export default function CardFilm({
  titolo,
  autore,
  sala,
  minuti = 0,
  orari = [],
  vietatoAiMinori = false,
  ultimiPostiRimasti = 0,
}) {
  return (
    <article className="card-film">
      <div className="titolo-film">
        <h2>{titolo}</h2>
        {/* Ternario: mostra il badge VM14 solo se vietatoAiMinori è true */}
        {vietatoAiMinori ? (
          <span className="badge-vietato">VM14</span>
        ) : null}
      </div>

      <p className="regista">di {autore}</p>
      <p className="info-sala">
        {sala} · {minuti} minuti
      </p>

      <ul className="orari">
        {/* Ogni orario è unico per il singolo film, quindi funge da key stabile */}
        {orari.map((orario) => (
          <li key={orario} className="orario">
            {orario}
          </li>
        ))}
      </ul>

      {/* Confronti booleani espliciti per evitare che 0 venga stampato in pagina con && */}
      {ultimiPostiRimasti === 0 ? (
        <p className="avviso-posti esaurito">Sold out</p>
      ) : (
        ultimiPostiRimasti > 0 &&
        ultimiPostiRimasti < 10 && (
          <p className="avviso-posti">Ultimi {ultimiPostiRimasti} posti!</p>
        )
      )}
    </article>
  );
}
