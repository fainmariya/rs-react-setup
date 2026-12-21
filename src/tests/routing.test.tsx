import { createMemoryRouter, RouterProvider } from 'react-router';
import { it, expect, beforeEach, afterEach, vi } from 'vitest';
import { routes } from '../routes';
import { mockFetch } from './mock-fetch';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';

beforeEach(() => {
  mockFetch();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderRoute(path: string) {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
  });
  render(<RouterProvider router={router} />);
  return router;
}

it('renders the home page', () => {
  renderRoute('/');

  expect(
    screen.getByRole('heading', {
      name: /Every character\s*has a story\./u,
    }),
  ).toBeInTheDocument();
});
it('renders the about page', () => {
  renderRoute('/about');
  expect(
    screen.getByRole('heading', {
      name: /A catalog where\s*the URL is the state/u,
    }),
  ).toBeInTheDocument();
});
it('renders the not found page', () => {
  renderRoute('/unknown-page');
  expect(
    screen.getByRole('heading', {
      name: '404',
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', {
      name: 'Back to characters →',
    }),
  ).toBeInTheDocument();
});
it('renders the character list', async () => {
  renderRoute('/catalog?name=&page=1');

  expect(
    await screen.findByRole('heading', {
      name: 'Rick Sanchez',
    }),
  ).toBeInTheDocument();
  expect(
    await screen.findByRole('heading', {
      name: 'Morty Smith',
    }),
  ).toBeInTheDocument();
});
it('changes the page when Next is clicked', async () => {
  const user = userEvent.setup();
  const router = renderRoute('/catalog?name=&page=1');
  expect(
    await screen.findByRole('heading', {
      name: 'Rick Sanchez',
    }),
  ).toBeInTheDocument();
  const nextButton = screen.getByRole('button', {
    name: /next/iu,
  });
  await user.click(nextButton);
  expect(
    await screen.findByRole('heading', {
      name: 'Summer Smith',
    }),
  ).toBeInTheDocument();

  const params = new URLSearchParams(router.state.location.search);
  expect(params.get('page')).toBe('2');
});
it('filters characters and resets pagination', async () => {
  const user = userEvent.setup();
  const router = renderRoute('/catalog?name=&page=2');

  expect(
    await screen.findByRole('heading', {
      name: 'Summer Smith',
    }),
  ).toBeInTheDocument();
  const searchInput = screen.getByRole('searchbox', {
    name: 'Search characters',
  });
  await user.type(searchInput, 'rick');
  const searchButton = screen.getByRole('button', {
    name: /search/iu,
  });
  await user.click(searchButton);
  expect(
    await screen.findByRole('heading', {
      name: 'Rick Sanchez',
    }),
  ).toBeInTheDocument();
  const params = new URLSearchParams(router.state.location.search);
  expect(params.get('page')).toBe('1');
  expect(params.get('name')).toBe('rick');
});
it('opens character details when a card is clicked', async () => {
  const user = userEvent.setup();
  const router = renderRoute('/catalog?name=&page=1');

  expect(
    await screen.findByRole('heading', {
      name: 'Rick Sanchez',
    }),
  ).toBeInTheDocument();
  const characterLink = screen.getByRole('link', {
    name: /Rick Sanchez/iu,
  });
  await user.click(characterLink);
  expect(
    await screen.findByRole('heading', {
      name: 'Character Details',
    }),
  ).toBeInTheDocument();
  expect(router.state.location.pathname).toBe('/catalog/1');
});
it('closes character details and preserves pagination', async () => {
  const user = userEvent.setup();
  const router = renderRoute('/catalog/3?name=&page=2');
  expect(
    await screen.findByRole('heading', {
      name: 'Character Details',
    }),
  ).toBeInTheDocument();

  const closeLink = screen.getByRole('link', {
    name: 'Close character details',
  });

  await user.click(closeLink);
  await waitFor(() => {
    expect(
      screen.queryByRole('heading', {
        name: 'Character Details',
      }),
    ).not.toBeInTheDocument();
  });

  expect(router.state.location.pathname).toBe('/catalog');

  const params = new URLSearchParams(router.state.location.search);

  expect(params.get('page')).toBe('2');
});
it('shows an error for an invalid character ID', async () => {
  renderRoute('/catalog/abc?name=&page=1');

  expect(await screen.findByText('Invalid character ID')).toBeInTheDocument();
});
