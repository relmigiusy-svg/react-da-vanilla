export default function Header({
  titolo = 'Il cinema di quartiere',
  sottotitolo = '',
}) {
  return (
    <header className="intestazione">
      <h1>{titolo}</h1>
      {sottotitolo !== '' && <p>{sottotitolo}</p>}
    </header>
  );
}
