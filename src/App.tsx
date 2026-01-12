import { useState } from "react";
import "./App.css";
import PokemonCard from "./PokemonCard";
import PokemonList from "./components/PokemonList";


function App() {
  const [pokemonName, setPokemonName] = useState("bulbasaur");
  const selectedPokemon = PokemonList.find((pokemon) => pokemon.name === pokemonName);
  
  return (
    <div className="App">
      <h1>Pokedex</h1>
      <nav>
       {PokemonList.map((onePokemonFromTheList) => (
          <button
            key={onePokemonFromTheList.name}
            type="button"
            onClick={() => setPokemonName(onePokemonFromTheList.name)}
          >
            {onePokemonFromTheList.name}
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
