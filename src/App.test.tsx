import { render, screen } from '@testing-library/react';
import { RootLayout } from './App';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { AboutPage } from './pages/AboutPage';
import { NotFound } from './pages/NotFound';
import { MemoryRouter } from 'react-router';
import { HomePage } from './HomePage';
import { vi } from 'vitest';
import { CharactersLayout } from './features/characters/CharactersLayout';
import { getCharacters } from './features/characters/api';

vi.mock('./features/characters/api', () => ({
  getCharacters: vi.fn(),
}));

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

describe('Static pages', () => {
  it('renders About page', () => {
    render(<AboutPage />);

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
  });

  it('renders NotFound page with link to home', () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Sorry' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/');
  });

  it('renders Home page with link to characters', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Character Catalog' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Ready to explore?' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Explore Characters' })).toHaveAttribute(
      'href',
      '/characters',
    );
  });
});

describe('CharactersLayout', () => {
  it('renders characters and preserves URL search params in detail links', async () => {
    vi.mocked(getCharacters).mockResolvedValue({
      results: [
        {
          id: 1,
          name: 'Rick Sanchez',
          image: 'rick.jpg',
          status: 'Alive',
          species: 'Human',
          type: '',
          gender: 'Male',
          origin: { name: 'Earth', url: '' },
          location: { name: 'Earth', url: '' },
          episode: [],
          url: '',
          created: '',
        },
      ],
      info: {
        count: 1,
        pages: 1,
        next: null,
        prev: null,
      },
    });

    const router = createMemoryRouter(
      [
        {
          path: '/characters',
          element: <CharactersLayout />,
        },
      ],
      {
        initialEntries: ['/characters?page=2&search=Rick'],
      },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /Rick Sanchez/u })).toHaveAttribute(
      'href',
      '/characters/details/1?page=2&search=Rick',
    );
  });
});
