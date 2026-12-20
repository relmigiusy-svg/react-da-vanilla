export default function Footer({
  testo = 'Iscrizioni allo sportello della biblioteca, dal lunedì al venerdì.',
}) {
  return (
    <footer className="pie-pagina">
      <p>{testo}</p>
    </footer>
  );
}
