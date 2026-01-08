import type { Pokemon } from "./PokemonList";

const PokemonCard: React.FC<Pokemon> = ({ name, imageUrl, description }) => {
  return (
    <figure className="pokemon-card">
      {imageUrl ? (
        <img src={imageUrl} alt={name} />
      ) : (
        <p>???</p>
      )}
      
      <figcaption>
        <h3>{name}</h3>
        {description && <p>{description}</p>}
      </figcaption>
    </figure>
  );
};

export default PokemonCard;