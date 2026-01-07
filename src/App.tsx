import './App.css';
import PokemonCard from './components/PokemonCard';

function App() {
  return (
    <div className="app">
      <h1>Pokémon Cards</h1>

      {/* Une seule carte Pokémon */}
      <PokemonCard
        name="Bulbasaur"
        imageUrl="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
        description="Pokémon de type Plante/Poison"
      />
    </div>
  );
}

export default App;