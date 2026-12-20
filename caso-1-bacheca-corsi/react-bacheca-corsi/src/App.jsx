import elencoCorsi from './dati/elencoCorsi';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header
        titolo="La bacheca dei corsi"
        sottotitolo="I corsi serali della biblioteca civica, da gennaio a marzo."
      />
      <Main elencoCorsi={elencoCorsi} />
      <Footer testo="Iscrizioni allo sportello della biblioteca, dal lunedì al venerdì." />
    </>
  );
}
