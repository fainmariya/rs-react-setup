import { render, screen } from '@testing-library/react';
import { ThemeProvider } from './context/ThemeProvider';

import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { routes } from './routes';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    const testRouter = createMemoryRouter(routes, {
      initialEntries: ['/'],
    });
    render(
      <ThemeProvider>
        <RouterProvider router={testRouter} />
      </ThemeProvider>,
    );
    expect(screen.getByRole('heading', { name: /Welcome to MiniShop/iu })).toBeInTheDocument();
  });
});
