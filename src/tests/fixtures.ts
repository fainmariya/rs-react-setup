import type { Character, CharactersResponse } from '../types/character';

export const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/rick.jpg',
  episode: [],
  origin: {
    name: 'Earth',
    url: '',
  },
  location: {
    name: 'Citadel of Ricks',
    url: '',
  },
};

export const morty: Character = {
  ...rick,
  id: 2,
  name: 'Morty Smith',
  image: 'https://example.com/morty.jpg',
  location: {
    name: 'Earth',
    url: '',
  },
};

export const summer: Character = {
  ...rick,
  id: 3,
  name: 'Summer Smith',
  gender: 'Female',
  image: 'https://example.com/summer.jpg',
  location: {
    name: 'Earth',
    url: '',
  },
};
export const firstPage: CharactersResponse = {
  info: {
    count: 3,
    pages: 2,
    next: 'https://rickandmortyapi.com/api/character?page=2',
    prev: null,
  },
  results: [rick, morty],
};
export const secondPage: CharactersResponse = {
  info: {
    count: 3,
    pages: 2,
    next: null,
    prev: 'https://rickandmortyapi.com/api/character?page=1',
  },
  results: [summer],
};
export const searchResults: CharactersResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [rick],
};
