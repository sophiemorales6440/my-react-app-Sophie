import { useState } from "react";
import "./App.css";

import PokemonCard from "./components/PokemonCard";
import pokemonList from './components/PokemonList';



function App() {
  const [pokemonName, setPokemonName] = useState("bulbasaur");

  const selectedPokemon = pokemonList.find((pokemon) => pokemon.name === pokemonName);

  

  return (
    <div className="App">
      <h1>Pokédex</h1>
      <nav>
        {pokemonList.map((pokemon) => (
          <button
            key={pokemon.name}
            onClick={() => setPokemonName(pokemon.name)}
          >
            {pokemon.name}
          </button>
        ))}
      </nav>
      {selectedPokemon && (
        <PokemonCard pokemon={selectedPokemon} />
      )}
    </div>
  );
}

export default App;