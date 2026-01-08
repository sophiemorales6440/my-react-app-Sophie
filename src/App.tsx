
import './App.css';
import PokemonCard from './components/PokemonCard';
import pokemonList from './components/PokemonList';

function App() {
  // Changez l'index pour tester :
  // [0] = Bulbizarre avec image
  // [1] = Salamèche avec ???
  const pokemon = pokemonList[0];
  
  return (
    <div className="App">
      <h1>Pokédex</h1>
      <PokemonCard
        name={pokemon.name}
        imageUrl={pokemon.imageUrl}
        description={pokemon.description}
      />
    </div>
  );
}

export default App;