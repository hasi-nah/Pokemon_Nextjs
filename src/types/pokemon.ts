export interface PokemonTypeInfo {
  name: string;
  label: string;
  color: string;
  textColor: string;
}

export interface PokemonListItem {
  id: number;
  name: string;
  image: string;
  types: string[];
}

export interface PokemonStat {
  name: string;
  label: string;
  value: number;
}

export interface PokemonEvolution {
  id: number;
  name: string;
  image: string;
  types: string[];
}

export interface PokemonDetail {
  id: number;
  name: string;
  image: string;
  description: string;
  category: string;
  height: number; // en mètres
  weight: number; // en kg
  abilities: string[];
  types: string[];
  weaknesses: string[];
  stats: PokemonStat[];
  evolutions: PokemonEvolution[];
  prevPokemon: { id: number; name: string } | null;
  nextPokemon: { id: number; name: string } | null;
}

export interface PaginatedPokemonResponse {
  items: PokemonListItem[];
  total: number;
  page: number;
  totalPages: number;
}