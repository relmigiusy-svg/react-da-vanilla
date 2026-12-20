export default function Header({
  titolo = 'La bacheca dei corsi',
  sottotitolo = '',
}) {
  return (
    <header className="intestazione">
      <h1>{titolo}</h1>
      {sottotitolo !== '' && <p>{sottotitolo}</p>}
    </header>
  );
}
