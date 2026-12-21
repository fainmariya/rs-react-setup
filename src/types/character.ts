export interface Character {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  gender: CharacterGender;
  image: string;
  episode: string[];
  origin: CharacterLocation;
  location: CharacterLocation;
}
export interface CharacterLocation {
  name: string;
  url: string;
}
export interface PaginationInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}
export interface CharactersResponse {
  info: PaginationInfo;
  results: Character[];
}
type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
type CharacterGender = 'Male' | 'Female' | 'Genderless' | 'unknown';
