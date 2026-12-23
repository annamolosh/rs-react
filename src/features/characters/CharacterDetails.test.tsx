import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { CharacterDetails } from './CharacterDetails';
import { getEpisode } from './api';
import type { Character, Episode } from './types';

vi.mock('./api', () => ({
  getEpisode: vi.fn(),
}));

const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: 'rick.jpg',
  episode: ['https://example.com/episode/1'],
  url: '',
  created: '',
};

const episode: Episode = {
  id: 1,
  name: 'Pilot',
  air_date: 'December 2, 2013',
  episode: 'S01E01',
  characters: [],
  url: '',
  created: '',
};

function renderDetails() {
  const router = createMemoryRouter(
    [
      {
        path: '/characters',
        element: <h1>Characters list</h1>,
      },
      {
        path: '/characters/details/:id',
        element: <CharacterDetails />,
        loader: () => character,
      },
    ],
    {
      initialEntries: ['/characters/details/1?page=2&search=Rick'],
    },
  );

  render(<RouterProvider router={router} />);

  return router;
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('CharacterDetails rendering', () => {
  it('renders character information and episode', async () => {
    vi.mocked(getEpisode).mockResolvedValue(episode);

    renderDetails();

    expect(await screen.findByText('Pilot')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();
    expect(screen.getByText('Male')).toBeInTheDocument();
    expect(screen.getByText('Earth')).toBeInTheDocument();
  });

  it('shows Loading when character has no episodes', async () => {
    const characterWithoutEpisodes = {
      ...character,
      episode: [],
    };

    const router = createMemoryRouter(
      [
        {
          path: '/characters/details/:id',
          element: <CharacterDetails />,
          loader: () => characterWithoutEpisodes,
          HydrateFallback: () => <p>Loading route...</p>,
        },
      ],
      {
        initialEntries: ['/characters/details/1'],
      },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(getEpisode).not.toHaveBeenCalled();
  });
});

describe('CharacterDetails interactions', () => {
  it('returns to characters list and preserves search params when Close is clicked', async () => {
    vi.mocked(getEpisode).mockResolvedValue(episode);

    const router = renderDetails();
    const user = userEvent.setup();

    await screen.findByText('Pilot');
    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(await screen.findByRole('heading', { name: 'Characters list' })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=2&search=Rick');
  });

  it('handles episode loading errors', async () => {
    vi.mocked(getEpisode).mockRejectedValue(new Error('Network error'));
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    renderDetails();

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('Failed to load episode:', expect.any(Error));
    });

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});
