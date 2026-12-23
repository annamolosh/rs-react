import { describe, it, expect, vi, afterEach } from 'vitest';
import { getCharacter, getCharacters, getEpisode } from './api';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('getCharacter', () => {
  it('fetches a character', async () => {
    const character = { id: 1, name: 'Rick Sanchez' };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => character,
    } as unknown as Response);

    await expect(getCharacter('1')).resolves.toEqual(character);
  });

  it('throws an error when fetching a character fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
    } as Response);

    await expect(getCharacter('1')).rejects.toThrow('Failed to fetch character');
  });
});

describe('getCharacters', () => {
  it('fetches characters', async () => {
    const characters = { results: [{ id: 1, name: 'Rick Sanchez' }] };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => characters,
    } as unknown as Response);

    await expect(getCharacters()).resolves.toEqual(characters);
  });

  it('throws an error when fetching characters fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
    } as Response);

    await expect(getCharacters()).rejects.toThrow('Failed to fetch characters');
  });
});

describe('getEpisode', () => {
  it('fetches an episode', async () => {
    const episode = { id: 1, name: 'Pilot' };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => episode,
    } as unknown as Response);

    await expect(getEpisode('https://example.com/episode/1')).resolves.toEqual(episode);
  });

  it('throws an error when fetching an episode fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
    } as Response);

    await expect(getEpisode('https://example.com/episode/1')).rejects.toThrow(
      'Failed to fetch episode',
    );
  });
});
