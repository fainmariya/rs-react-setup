import type { Character } from '../types/character';
import { Link, useSearchParams } from 'react-router';
import './CharacterCard.css';

export interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  const [searchParams] = useSearchParams();
  const characterUrl = `/catalog/${character.id}?${searchParams.toString()}`;

  return (
    <Link to={characterUrl} className="character-card__link">
      <article className="character-card">
        <img className="character-card__image" src={character.image} alt={character.name} />
        <div className="character-card__content">
          <h2 className="character-card__name">{character.name}</h2>
          <p className="character-card__status">
            <span
              className={`character-card__dot character-card__dot--${character.status.toLowerCase()}`}
            />
            {character.status}
          </p>
          <p className="character-card__species">{character.species}</p>
        </div>
      </article>
    </Link>
  );
}
