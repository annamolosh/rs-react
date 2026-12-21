import type { Character, CharactersResponse, Episode } from './types';

export async function getCharacter(id: string): Promise<Character> {
  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch character');
  }
  const data = await response.json();
  return data;
}

export async function getCharacters(): Promise<CharactersResponse> {
  const response = await fetch(`https://rickandmortyapi.com/api/character`);

  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }
  const data = await response.json();
  return data;
}

export async function getEpisode(url: string): Promise<Episode> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to fetch episode');
  }
  const data = await response.json();
  return data;
}
