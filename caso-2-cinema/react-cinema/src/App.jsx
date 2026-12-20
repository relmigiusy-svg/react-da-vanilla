import elencoFilm from './dati/elencoFilm';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header
        titolo="Il cinema di quartiere"
        sottotitolo="La programmazione di stasera"
      />
      <Main elencoFilm={elencoFilm} />
      <Footer testo="Biglietto intero 8 €, ridotto 6 €. Il martedì tutti i film a 5 €." />
    </>
  );
}
