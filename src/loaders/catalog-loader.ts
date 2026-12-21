import { getCharacters } from '../api/characters-api';
import { replace, type LoaderFunctionArgs } from 'react-router';

export async function catalogLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page') ?? '1');
  if (page < 1 || !Number.isInteger(page)) {
    url.searchParams.set('page', '1');
  }
  if (!url.searchParams.has('page')) {
    url.searchParams.set('page', '1');
  }
  if (!url.searchParams.has('name')) {
    url.searchParams.set('name', '');
  }
  if (request.url !== url.toString()) {
    return replace(url.pathname + url.search);
  }
  const name = url.searchParams.get('name') ?? '';
  const data = await getCharacters(page, name);
  return data;
}
