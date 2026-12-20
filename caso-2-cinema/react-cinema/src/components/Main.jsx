import CardFilm from './CardFilm';

export default function Main({ elencoFilm = [] }) {
  return (
    <main className="elenco-film">
      {elencoFilm.map((film) => (
        <CardFilm
          key={film.id}
          titolo={film.titolo}
          autore={film.regista}
          sala={film.sala}
          minuti={film.durataMinuti}
          orari={film.orari}
          vietatoAiMinori={film.vietatoMinori14}
          ultimiPostiRimasti={film.postiRimasti}
        />
      ))}
    </main>
  );
}
