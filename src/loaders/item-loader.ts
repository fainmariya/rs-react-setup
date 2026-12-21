import type { LoaderFunctionArgs } from 'react-router';
import { getCharacterById } from '../api/characters-api';

export async function itemLoader({ params }: LoaderFunctionArgs) {
  const id = Number(params.id);
  if (id < 1 || !Number.isInteger(id)) {
    throw new Response('Invalid character ID', { status: 400 });
  }
  const result = await getCharacterById(id);

  return result;
}
