import { render, screen } from '@testing-library/react';
import { RootLayout } from './App';
import { createMemoryRouter, RouterProvider } from 'react-router';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('Child route', () => {
  it('renders child route inside shared layout', () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <RootLayout />,
          children: [
            {
              path: 'test',
              element: <h1>Child page</h1>,
            },
          ],
        },
      ],
      {
        initialEntries: ['/test'],
      },
    );

    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { name: 'Child page' })).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});

describe('404 route', () => {
  it('renders 404 page inside shared layout ', () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <RootLayout />,
          children: [
            {
              path: 'test',
              element: <h1>Child page</h1>,
            },
            {
              path: '*',
              element: <h1>Page not found</h1>,
            },
          ],
        },
      ],
      {
        initialEntries: ['/unknown-page'],
      },
    );

    render(<RouterProvider router={router} />);

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
