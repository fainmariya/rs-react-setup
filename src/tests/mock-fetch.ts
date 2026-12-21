import { vi } from 'vitest';
import { firstPage, secondPage, searchResults, rick, morty, summer } from './fixtures';

export function mockFetch() {
  vi.stubGlobal(
    'fetch',
    vi.fn((input: string) => {
      const url = new URL(input);

      if (url.pathname === '/api/character/1') {
        return Response.json(rick);
      }
      if (url.pathname === '/api/character/2') {
        return Response.json(morty);
      }
      if (url.pathname === '/api/character/3') {
        return Response.json(summer);
      }
      if (url.pathname === '/api/character') {
        const page = url.searchParams.get('page');
        const name = url.searchParams.get('name');

        if (name === 'rick') {
          return Response.json(searchResults);
        }
        if (page === '2') {
          return Response.json(secondPage);
        }
        if (page === '1') {
          return Response.json(firstPage);
        }
      }
      return new Response('Not found', { status: 404 });
    }),
  );
}
