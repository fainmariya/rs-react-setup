import type { Character } from '../types/character';
import { CharacterCard } from './CharacterCard';

interface CharacterListProps {
  characters: Character[];
}

export function CharacterList({ characters }: CharacterListProps) {
  return (
    <section className="catalog__grid">
      {characters.length === 0 ? (
        <p className="catalog__empty">No characters found</p>
      ) : (
        characters.map((character) => <CharacterCard key={character.id} character={character} />)
      )}
    </section>
  );
}
