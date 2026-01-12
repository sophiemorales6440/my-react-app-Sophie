import './App.css';
import { useState } from 'react';
import PokemonCard from './components/PokemonCard';
import pokemonList from './components/PokemonList';

function App() {
   const [pokemonName, setPokemonName] = useState("bulbasaur");
   const selectedPokemon = pokemonList.find(
    (pokemon) => pokemon.name === pokemonName
  );

  return (
<div className="App">
      <h1>Pokédex</h1>
          {selectedPokemon && (
        <PokemonCard pokemon={selectedPokemon} />
      )}

      <div>
        <button onClick={() => setPokemonName("bulbasaur")}>
          Bulbasaur
        </button>

        <button onClick={() => setPokemonName("mew")}>
          Mew
        </button>

      </div>
    </div>
  );
}



export default App;