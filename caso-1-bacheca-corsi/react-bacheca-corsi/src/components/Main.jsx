import Card from './Card';

export default function Main({ elencoCorsi = [] }) {
  return (
    <main className="griglia-corsi">
      {elencoCorsi.map((corso) => (
        <Card
          key={corso.id}
          titolo={corso.titolo}
          autore={corso.autore}
          tags={corso.tags}
          prezzo={corso.prezzo}
          novita={corso.novita}
        />
      ))}
    </main>
  );
}
