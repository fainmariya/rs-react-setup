import type { Character } from '../types/character';
import { Link, useSearchParams } from 'react-router';

export interface CharacterCardProps {
  character: Character;
}
export function CharacterCard({ character }: CharacterCardProps) {
  const [searchParams] = useSearchParams();
  const characterUrl = `/catalog/${character.id}?${searchParams.toString()}`;

  return (
    <Link to={characterUrl}>
      <article>
        <img src={character.image} alt={character.name} />
        <h2>{character.name}</h2>
        <p>{character.status}</p>
        <p>{character.species}</p>
      </article>
    </Link>
  );
}
