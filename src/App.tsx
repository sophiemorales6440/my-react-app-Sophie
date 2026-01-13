import { useState, useEffect } from "react";
import PokemonCard from "./PokemonCard";
import PokemonList from "./PokemonList";
import "./App.css";

function App() {
  useEffect(() => {
    alert("hello pokemon trainer :)");
  }, []);
  
  const [pokemonName, setPokemonName] = useState("bulbasaur");
  const selectedPokemon = PokemonList.find((pokemon) => pokemon.name === pokemonName);
  
  const handlePokemonClick = (name: string) => {
  
    setPokemonName(name);
    
    if (name === "pikachu") {
      alert("pika pikachu !!!");
    }
  };
  
  return (
    <div className="App">
      <h1>Pokedex</h1>
      <nav>
       {PokemonList.map((onePokemonFromTheList) => (
          <button
            key={onePokemonFromTheList.name}
            type="button"
            onClick={() => handlePokemonClick(onePokemonFromTheList.name)}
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