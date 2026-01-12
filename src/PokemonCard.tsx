// src/PokemonCard.tsx
import type { Pokemon } from "./types/pokemon";
import styles from "./PokemonCard.module.css";

type Props = { pokemon: Pokemon };

function PokemonCard({ pokemon }: Props) {
  return (
    <figure className={styles.card}>
      <img
        src={pokemon.imgSrc}
        alt={pokemon.name}
        className={styles.cardImg}
      />
      <figcaption>{pokemon.name}</figcaption>
      {pokemon.description && <p className={styles.description}>{pokemon.description}</p>}
      <small className={styles.type}>{pokemon.type?.name}</small>
    </figure>
  );
}

export default PokemonCard;