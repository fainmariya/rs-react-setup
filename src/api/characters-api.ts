import type { CharactersResponse, Character } from '../types/character';

const BASE_URL = 'https://rickandmortyapi.com/api';

export async function getCharacters(page: number, name: string): Promise<CharactersResponse> {
  const urlParams = new URLSearchParams({
    page: String(page),
    name,
  });
  const url = `${BASE_URL}/character?${urlParams}`;
  const response = await fetch(url);
  if (response.status === 404) {
    return {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };
  }
  if (!response.ok) {
    throw new Response('Failed to fetch character', { status: response.status });
  }
  const data: CharactersResponse = await response.json();

  return data;
}
export async function getCharacterById(id: number): Promise<Character> {
  const url = `${BASE_URL}/character/${id}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Response('Failed to fetch character', { status: response.status });
  }
  const data: Character = await response.json();

  return data;
}
