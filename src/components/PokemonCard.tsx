import type { Pokemon } from "../types/pokemon";

interface PokemonCardProps {
  pokemon: Pokemon;
}

const PokemonCard = ({ pokemon }: PokemonCardProps) => {
  return (
    <figure className="pokemon-card">
      {pokemon.imgSrc ? (
        <img src={pokemon.imgSrc} alt={pokemon.name} />
      ) : (
        <p>???</p>
      )}

      <figcaption>
        <h3>{pokemon.name}</h3>

        <p className="pokemon-type">
          Type: {pokemon.type.name}
        </p>

        {pokemon.type.imgSrc && (
          <img
            src={pokemon.type.imgSrc}
            alt={pokemon.type.name}
          />
        )}
      </figcaption>
    </figure>
  );
};

export default PokemonCard;

