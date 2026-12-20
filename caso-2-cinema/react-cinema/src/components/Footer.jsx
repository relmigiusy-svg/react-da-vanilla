export default function Footer({
  testo = 'Biglietto intero 8 €, ridotto 6 €. Il martedì tutti i film a 5 €.',
}) {
  return (
    <footer className="pie-pagina">
      <p>{testo}</p>
    </footer>
  );
}
