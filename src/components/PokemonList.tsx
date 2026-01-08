export interface Pokemon {
  name: string;
  imageUrl: string;
  description?: string;
}


const PokemonList: Pokemon[] = [
  {
    name: "bulbasaur",
    imageUrl:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
  },
  {
    name: "mew",
    imageUrl:""
  }     
];

export default PokemonList;