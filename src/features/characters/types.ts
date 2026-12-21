export interface Character {
  name: string;
  status: string;
  species: string;
  gender: string;
  id: number;
  image: string;
  location: {
    name: string;
    url: string;
  };
  episode: string[];
}

export interface CharactersResponse {
  results: Character[];
}

export interface Episode {
  name: string;
}
