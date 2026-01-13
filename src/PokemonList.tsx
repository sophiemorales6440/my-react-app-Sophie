import type { Pokemon } from "./types/pokemon";


const PokemonList: Pokemon[] = [
  {
    name: "bulbasaur",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
    type: { name: "Plante" },
  },
  {
    name: "mew",
    imgSrc: "src/assets/Mew-Pokemon-Free-PNG-Clip-Art.png",
    type: { name: "Psy" },
  },
  {
    name: "pancham",
    imgSrc: "src/assets/Pancham-Pokemon-Transparent-Free-PNG.png",
    type: { name: "Combat" },
  },
  {
    name: "charmander",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
    type: { name: "Feu" },
  },
  {
    name: "squirtle",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
    type: { name: "Eau" },
  },
  {
    name: "pikachu",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    type: { name: "Électrik" },
  },
];
export default PokemonList;