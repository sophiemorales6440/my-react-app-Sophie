const PokemonCard = ({ pokemon }) => {
  return (
    <figure className="pokemon-card">
      {pokemon.imageUrl ? (
        <img src={pokemon.imageUrl} alt={pokemon.name} />
      ) : (
        <p>???</p>
      )}
      
      <figcaption>
        <h3>{pokemon.name}</h3>
        {pokemon.type && <p className="pokemon-type">Type: {pokemon.type}</p>}
        {pokemon.description && <p>{pokemon.description}</p>}
      </figcaption>
    </figure>
  );
};

export default PokemonCard;