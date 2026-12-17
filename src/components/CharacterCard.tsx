import type { Character } from '../types/character';

export interface CharacterCardProps {
  character: Character;
}
export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <article>
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>{character.status}</p>
      <p>{character.species}</p>
    </article>
  );
}
