export interface PokemonType {
  name: string;
  imgSrc?: string;
}

export interface Pokemon {
  name: string;
  imgSrc: string;
  description?: string;
  type: PokemonType;
}
