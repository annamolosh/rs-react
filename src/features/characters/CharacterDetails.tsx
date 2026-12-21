import { useNavigate, useSearchParams, useLoaderData } from 'react-router';
import type { Character } from './types';

import { useState, useEffect } from 'react';
import { getEpisode } from './api';
import type { Episode } from './types';

export function CharacterDetails() {
  const character = useLoaderData() as Character;
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = searchParams.toString();
  useEffect(() => {
    async function loadEpisode() {
      try {
        if (character.episode.length > 0) {
          const data = await getEpisode(character.episode[0]);
          setEpisode(data);
        }
      } catch (error) {
        console.error('Failed to load episode:', error);
      }
    }
    loadEpisode();
  }, [character]);

  return (
    <div className="character-details">
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <div className="character-info">
        <span className="character-status">{character.status}</span>
        <span className="character-species">{character.species}</span>
        <span className="character-gender">{character.gender}</span>
      </div>
      <div className="character-extra-info">
        <p>
          Last known location:<span>{character.location.name}</span>
        </p>
        <p>
          First seen in:<span>{episode ? episode.name : 'Loading...'}</span>
        </p>
      </div>
      <button onClick={() => navigate(`/characters${query ? `?${query}` : ''}`)}>Close</button>
    </div>
  );
}
