import './App.css';
import PokemonCard from './components/PokemonCard';
import pokemonList from './components/PokemonList';

function App() {
  return (
    <div className="App">
      <h1>Pokédex</h1>
      <PokemonCard pokemon={pokemonList[0]} />
    </div>
  );
}

export default App;