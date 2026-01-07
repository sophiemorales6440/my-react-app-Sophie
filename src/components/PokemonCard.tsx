import React from "react";

interface PokemonCardProps {
  name: string;
  imageUrl: string;
  description?: string;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ name, imageUrl, description }) => {
  return (
    <figure className="pokemon-card">
      <img src={imageUrl} alt={name} />
      <figcaption>
        <h3>{name}</h3>
        {description && <p>{description}</p>}
      </figcaption>
    </figure>
  );
};

export default PokemonCard;

