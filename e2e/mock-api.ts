import type { Page } from '@playwright/test';
import { firstPage, secondPage, searchResults, rick, morty, summer } from '../src/tests/fixtures';

const URL_PATTERN = /^https:\/\/rickandmortyapi\.com\/api\/character(?:[/?]|$)/u;
export async function mockApi(page: Page) {
  await page.route(URL_PATTERN, async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === '/api/character/1') {
      await route.fulfill({ json: rick });
      return;
    }
    if (url.pathname === '/api/character/2') {
      await route.fulfill({ json: morty });
      return;
    }
    if (url.pathname === '/api/character/3') {
      await route.fulfill({ json: summer });
      return;
    }

    if (url.pathname === '/api/character') {
      const pageNumber = url.searchParams.get('page');
      const name = url.searchParams.get('name');

      if (name === 'rick' && pageNumber === '1') {
        await route.fulfill({ json: searchResults });
        return;
      }

      if (name === '' && pageNumber === '1') {
        await route.fulfill({ json: firstPage });
        return;
      }

      if (name === '' && pageNumber === '2') {
        await route.fulfill({ json: secondPage });
        return;
      }
    }

    await route.fulfill({ status: 404 });
  });
}
