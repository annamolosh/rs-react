import { Outlet, Link, useSearchParams } from 'react-router';
import { useState, useEffect } from 'react';
import type { Character } from './types';
import { getCharacters } from './api';

export function CharactersLayout() {
  const [searchParams] = useSearchParams();
  const [characters, setCharacters] = useState<Character[]>([]);
  useEffect(() => {
    async function loadCharacters() {
      try {
        const data = await getCharacters();
        setCharacters(data.results);
      } catch (error) {
        console.error(error);
      }
    }
    loadCharacters();
  }, []);
  const query = searchParams.toString();
  return (
    <div className="characters-layout">
      <p>Characters</p>

      <div className="characters-content">
        <div className="characters-list">
          {characters.map((character) => (
            <Link
              key={character.id}
              to={`/characters/details/${character.id}${query ? `?${query}` : ''}`}
              className="character-link"
            >
              <img src={character.image} alt={character.name} />
              <h2>{character.name}</h2>
            </Link>
          ))}
        </div>
        <Outlet />
      </div>
    </div>
  );
}
