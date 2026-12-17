import type { LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '../api/characters-api';

export async function catalogLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const name = url.searchParams.get('name') ?? '';
  const page = Number(url.searchParams.get('page') ?? '1');
  const data = await getCharacters(page, name);
  return data;
}
