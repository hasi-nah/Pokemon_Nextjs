import type {
  PokemonDetail,
  PokemonEvolution,
  PokemonListItem,
} from "@/types/pokemon";
import { POKEMON_PER_PAGE, STAT_LABELS, TOTAL_POKEMON } from "./constants";

const POKEAPI_BASE = "https://pokeapi.co/api/v2";

interface RawNamedResource {
  name: string;
  url: string;
}

interface RawLocalizedName {
  language: { name: string };
  name: string;
}

interface RawFlavorText {
  language: { name: string };
  flavor_text: string;
}

interface RawGenus {
  language: { name: string };
  genus: string;
}

interface RawEvolutionChainNode {
  species: RawNamedResource;
  evolves_to: RawEvolutionChainNode[];
}

const KNOWN_POKEMON_FR: Record<
  number,
  {
    name: string;
    types: string[];
    category: string;
    description: string;
    height: number;
    weight: number;
    abilities: string[];
    weaknesses: string[];
    stats: { name: string; value: number }[];
  }
> = {
  1: {
    name: "Bulbizarre",
    types: ["grass", "poison"],
    category: "Graine",
    description:
      "Il y a une graine sur son dos depuis sa naissance. Il absorbe les nutriments qu'elle contient pour grandir.",
    height: 0.7,
    weight: 6.9,
    abilities: ["Engrais", "Chlorophylle"],
    weaknesses: ["fire", "ice", "flying", "psychic"],
    stats: [
      { name: "hp", value: 45 },
      { name: "attack", value: 49 },
      { name: "defense", value: 49 },
      { name: "special-attack", value: 65 },
      { name: "special-defense", value: 65 },
      { name: "speed", value: 45 },
    ],
  },
  2: {
    name: "Herbizarre",
    types: ["grass", "poison"],
    category: "Graine",
    description:
      "Son bulbe dorsal grossit en absorbant les nutriments. Il dégage un parfum doux lorsqu'il est prêt à éclore.",
    height: 1.0,
    weight: 13.0,
    abilities: ["Engrais", "Chlorophylle"],
    weaknesses: ["fire", "ice", "flying", "psychic"],
    stats: [
      { name: "hp", value: 60 },
      { name: "attack", value: 62 },
      { name: "defense", value: 63 },
      { name: "special-attack", value: 80 },
      { name: "special-defense", value: 80 },
      { name: "speed", value: 60 },
    ],
  },
  3: {
    name: "Florizarre",
    types: ["grass", "poison"],
    category: "Graine",
    description:
      "Sa fleur absorbe les rayons du soleil pour en faire de l'énergie. Elle est particulièrement vive au soleil.",
    height: 2.0,
    weight: 100.0,
    abilities: ["Engrais", "Chlorophylle"],
    weaknesses: ["fire", "ice", "flying", "psychic"],
    stats: [
      { name: "hp", value: 80 },
      { name: "attack", value: 82 },
      { name: "defense", value: 83 },
      { name: "special-attack", value: 100 },
      { name: "special-defense", value: 100 },
      { name: "speed", value: 80 },
    ],
  },
  4: {
    name: "Salamèche",
    types: ["fire"],
    category: "Lézard",
    description:
      "La flamme au bout de sa queue reflète son humeur. Elle vacille quand il est content et brûle fort quand il s'énerve.",
    height: 0.6,
    weight: 8.5,
    abilities: ["Brasier", "Force Soleil"],
    weaknesses: ["water", "ground", "rock"],
    stats: [
      { name: "hp", value: 39 },
      { name: "attack", value: 52 },
      { name: "defense", value: 43 },
      { name: "special-attack", value: 60 },
      { name: "special-defense", value: 50 },
      { name: "speed", value: 65 },
    ],
  },
  5: {
    name: "Reptincel",
    types: ["fire"],
    category: "Flamme",
    description:
      "Il lacère ses ennemis avec ses griffes acérées. Si un adversaire est coriace, la flamme de sa queue devient bleuâtre.",
    height: 1.1,
    weight: 19.0,
    abilities: ["Brasier", "Force Soleil"],
    weaknesses: ["water", "ground", "rock"],
    stats: [
      { name: "hp", value: 58 },
      { name: "attack", value: 64 },
      { name: "defense", value: 58 },
      { name: "special-attack", value: 80 },
      { name: "special-defense", value: 65 },
      { name: "speed", value: 80 },
    ],
  },
  6: {
    name: "Dracaufeu",
    types: ["fire", "flying"],
    category: "Flamme",
    description:
      "Il crache du feu capable de faire fondre la roche. Il peut déclencher des incendies de forêt involontaires.",
    height: 1.7,
    weight: 90.5,
    abilities: ["Brasier", "Force Soleil"],
    weaknesses: ["water", "electric", "rock"],
    stats: [
      { name: "hp", value: 78 },
      { name: "attack", value: 84 },
      { name: "defense", value: 78 },
      { name: "special-attack", value: 109 },
      { name: "special-defense", value: 85 },
      { name: "speed", value: 100 },
    ],
  },
  7: {
    name: "Carapuce",
    types: ["water"],
    category: "Minitortue",
    description:
      "Quand il rentre son long cou dans sa carapace, il peut projeter de l'eau avec une force considérable.",
    height: 0.5,
    weight: 9.0,
    abilities: ["Torrent", "Cuvette"],
    weaknesses: ["grass", "electric"],
    stats: [
      { name: "hp", value: 44 },
      { name: "attack", value: 48 },
      { name: "defense", value: 65 },
      { name: "special-attack", value: 50 },
      { name: "special-defense", value: 64 },
      { name: "speed", value: 43 },
    ],
  },
  8: {
    name: "Carabaffe",
    types: ["water"],
    category: "Tortue",
    description:
      "Il est reconnu comme un symbole de longévité. S'il a des algues sur sa carapace, il est plus âgé.",
    height: 1.0,
    weight: 22.5,
    abilities: ["Torrent", "Cuvette"],
    weaknesses: ["grass", "electric"],
    stats: [
      { name: "hp", value: 59 },
      { name: "attack", value: 63 },
      { name: "defense", value: 80 },
      { name: "special-attack", value: 65 },
      { name: "special-defense", value: 80 },
      { name: "speed", value: 58 },
    ],
  },
  9: {
    name: "Tortank",
    types: ["water"],
    category: "Carapace",
    description:
      "Il écrase ses adversaires de tout son poids. Il se cache dans sa carapace quand il se sent en danger.",
    height: 1.6,
    weight: 85.5,
    abilities: ["Torrent", "Cuvette"],
    weaknesses: ["grass", "electric"],
    stats: [
      { name: "hp", value: 79 },
      { name: "attack", value: 83 },
      { name: "defense", value: 100 },
      { name: "special-attack", value: 85 },
      { name: "special-defense", value: 105 },
      { name: "speed", value: 78 },
    ],
  },
};

function getIdFromUrl(url: string): number {
  const parts = url.split("/").filter(Boolean);
  return Number(parts[parts.length - 1]);
}

function getOfficialArtwork(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function pickFrenchName(
  names: RawLocalizedName[] | undefined,
  fallback: string
): string {
  const fr = names?.find((n) => n.language.name === "fr")?.name;
  return fr || fallback.charAt(0).toUpperCase() + fallback.slice(1);
}

function buildFallbackPage(offset: number, limit: number): PokemonListItem[] {
  return Array.from({ length: limit }, (_, index) => {
    const id = offset + index + 1;
    const known = KNOWN_POKEMON_FR[id];
    return {
      id,
      name: known ? known.name : `Pokémon #${id}`,
      image: getOfficialArtwork(id),
      types: known ? known.types : ["normal"],
    };
  });
}

function buildFallbackDetail(id: number): PokemonDetail {
  const known = KNOWN_POKEMON_FR[id];
  const baseStats = known?.stats ?? [
    { name: "hp", value: 60 },
    { name: "attack", value: 60 },
    { name: "defense", value: 60 },
    { name: "special-attack", value: 60 },
    { name: "special-defense", value: 60 },
    { name: "speed", value: 60 },
  ];

  const evolutions: PokemonEvolution[] = [];
  if (id >= 1 && id <= 3) {
    for (const evoId of [1, 2, 3]) {
      const evoKnown = KNOWN_POKEMON_FR[evoId];
      evolutions.push({
        id: evoId,
        name: evoKnown ? evoKnown.name : `Pokémon #${evoId}`,
        image: getOfficialArtwork(evoId),
        types: evoKnown ? evoKnown.types : ["grass", "poison"],
      });
    }
  } else if (id >= 4 && id <= 6) {
    for (const evoId of [4, 5, 6]) {
      const evoKnown = KNOWN_POKEMON_FR[evoId];
      evolutions.push({
        id: evoId,
        name: evoKnown ? evoKnown.name : `Pokémon #${evoId}`,
        image: getOfficialArtwork(evoId),
        types: evoKnown ? evoKnown.types : ["fire"],
      });
    }
  } else if (id >= 7 && id <= 9) {
    for (const evoId of [7, 8, 9]) {
      const evoKnown = KNOWN_POKEMON_FR[evoId];
      evolutions.push({
        id: evoId,
        name: evoKnown ? evoKnown.name : `Pokémon #${evoId}`,
        image: getOfficialArtwork(evoId),
        types: evoKnown ? evoKnown.types : ["water"],
      });
    }
  }

  const prevId = id > 1 ? id - 1 : null;
  const nextId = id < TOTAL_POKEMON ? id + 1 : null;

  return {
    id,
    name: known ? known.name : `Pokémon #${id}`,
    image: getOfficialArtwork(id),
    description: known
      ? known.description
      : "Données locales affichées en l'absence d'accès réseau à PokéAPI.",
    category: known ? known.category : "Pokémon",
    height: known ? known.height : 1.0,
    weight: known ? known.weight : 10.0,
    abilities: known ? known.abilities : ["Talent standard"],
    types: known ? known.types : ["normal"],
    weaknesses: known ? known.weaknesses : ["fighting"],
    stats: baseStats.map((s) => ({
      name: s.name,
      label: STAT_LABELS[s.name] ?? s.name,
      value: s.value,
    })),
    evolutions,
    prevPokemon: prevId
      ? {
          id: prevId,
          name: KNOWN_POKEMON_FR[prevId]?.name ?? `Pokémon #${prevId}`,
        }
      : null,
    nextPokemon: nextId
      ? {
          id: nextId,
          name: KNOWN_POKEMON_FR[nextId]?.name ?? `Pokémon #${nextId}`,
        }
      : null,
  };
}

/**
 * Récupère un bloc de 100 Pokémon pour la pagination (Serveur)
 */
export async function getPokemonPage(page: number): Promise<{
  items: PokemonListItem[];
  totalPages: number;
  currentPage: number;
}> {
  const totalPages = Math.ceil(TOTAL_POKEMON / POKEMON_PER_PAGE);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const offset = (currentPage - 1) * POKEMON_PER_PAGE;
  const limit = Math.min(POKEMON_PER_PAGE, TOTAL_POKEMON - offset);

  try {
    const listRes = await fetch(
      `${POKEAPI_BASE}/pokemon?offset=${offset}&limit=${limit}`,
      { next: { revalidate: 86400 } }
    );
    if (!listRes.ok) {
      return {
        items: buildFallbackPage(offset, limit),
        totalPages,
        currentPage,
      };
    }

    const listData: { results: RawNamedResource[] } = await listRes.json();

    const items = await Promise.all(
      listData.results.map(async (entry): Promise<PokemonListItem> => {
        const id = getIdFromUrl(entry.url);
        const [pokemonRes, speciesRes] = await Promise.all([
          fetch(`${POKEAPI_BASE}/pokemon/${id}`, { next: { revalidate: 86400 } }),
          fetch(`${POKEAPI_BASE}/pokemon-species/${id}`, {
            next: { revalidate: 86400 },
          }),
        ]);

        const pokemonData = pokemonRes.ok ? await pokemonRes.json() : null;
        const speciesData = speciesRes.ok ? await speciesRes.json() : null;

        return {
          id,
          name: pickFrenchName(speciesData?.names, entry.name),
          image: getOfficialArtwork(id),
          types:
            pokemonData?.types?.map(
              (t: { type: { name: string } }) => t.type.name
            ) ?? [],
        };
      })
    );

    return { items, totalPages, currentPage };
  } catch {
    return {
      items: buildFallbackPage(offset, limit),
      totalPages,
      currentPage,
    };
  }
}

/**
 * Récupère les détails complets d'un Pokémon (ex: Tortank N° 9)
 */
export async function getPokemonDetail(
  id: number
): Promise<PokemonDetail | null> {
  if (Number.isNaN(id) || id < 1 || id > TOTAL_POKEMON) return null;

  try {
    const [pokemonRes, speciesRes] = await Promise.all([
      fetch(`${POKEAPI_BASE}/pokemon/${id}`, { next: { revalidate: 86400 } }),
      fetch(`${POKEAPI_BASE}/pokemon-species/${id}`, {
        next: { revalidate: 86400 },
      }),
    ]);

    if (!pokemonRes.ok || !speciesRes.ok) {
      return buildFallbackDetail(id);
    }

    const pokemon = await pokemonRes.json();
    const species = await speciesRes.json();

    const name = pickFrenchName(species.names, pokemon.name);

    const rawDescription =
      (species.flavor_text_entries as RawFlavorText[] | undefined)?.find(
        (e) => e.language.name === "fr"
      )?.flavor_text ?? "Aucune description disponible.";
    const description = rawDescription.replace(/[\n\f\r]/g, " ");

    const rawCategory =
      (species.genera as RawGenus[] | undefined)?.find(
        (g) => g.language.name === "fr"
      )?.genus ?? "Pokémon";
    const category = rawCategory.replace(/^Pokémon\s+/i, "");

    const abilities: string[] = await Promise.all(
      pokemon.abilities.map(
        async (ab: { ability: { url: string; name: string } }) => {
          const res = await fetch(ab.ability.url, {
            next: { revalidate: 86400 },
          });
          if (!res.ok) return ab.ability.name;
          const data = await res.json();
          return pickFrenchName(data.names, ab.ability.name);
        }
      )
    );

    const types: string[] = pokemon.types.map(
      (t: { type: { name: string } }) => t.type.name
    );
    const weaknessSet = new Set<string>();
    await Promise.all(
      pokemon.types.map(async (t: { type: { url: string } }) => {
        const res = await fetch(t.type.url, { next: { revalidate: 86400 } });
        if (!res.ok) return;
        const data = await res.json();
        data.damage_relations.double_damage_from.forEach(
          (w: { name: string }) => weaknessSet.add(w.name)
        );
      })
    );

    const stats = pokemon.stats.map(
      (s: { base_stat: number; stat: { name: string } }) => ({
        name: s.stat.name,
        label: STAT_LABELS[s.stat.name] ?? s.stat.name,
        value: s.base_stat,
      })
    );

    const evolutions: PokemonEvolution[] = [];
    if (species.evolution_chain?.url) {
      const evoRes = await fetch(species.evolution_chain.url, {
        next: { revalidate: 86400 },
      });
      if (evoRes.ok) {
        const evoData = await evoRes.json();
        const evoIds: number[] = [];

        const traverse = (node: RawEvolutionChainNode) => {
          evoIds.push(getIdFromUrl(node.species.url));
          node.evolves_to.forEach(traverse);
        };
        traverse(evoData.chain);

        const evoItems = await Promise.all(
          evoIds.map(async (evoId): Promise<PokemonEvolution> => {
            const [pRes, sRes] = await Promise.all([
              fetch(`${POKEAPI_BASE}/pokemon/${evoId}`, {
                next: { revalidate: 86400 },
              }),
              fetch(`${POKEAPI_BASE}/pokemon-species/${evoId}`, {
                next: { revalidate: 86400 },
              }),
            ]);
            const pData = pRes.ok ? await pRes.json() : null;
            const sData = sRes.ok ? await sRes.json() : null;

            return {
              id: evoId,
              name: pickFrenchName(sData?.names, `#${evoId}`),
              image: getOfficialArtwork(evoId),
              types:
                pData?.types?.map(
                  (t: { type: { name: string } }) => t.type.name
                ) ?? [],
            };
          })
        );
        evolutions.push(...evoItems);
      }
    }

    const fetchMini = async (targetId: number) => {
      if (targetId < 1 || targetId > TOTAL_POKEMON) return null;
      const res = await fetch(`${POKEAPI_BASE}/pokemon-species/${targetId}`, {
        next: { revalidate: 86400 },
      });
      if (!res.ok) return { id: targetId, name: `#${targetId}` };
      const data = await res.json();
      return {
        id: targetId,
        name: pickFrenchName(data.names, `#${targetId}`),
      };
    };

    const [prevPokemon, nextPokemon] = await Promise.all([
      fetchMini(id - 1),
      fetchMini(id + 1),
    ]);

    return {
      id,
      name,
      image: getOfficialArtwork(id),
      description,
      category,
      height: pokemon.height / 10,
      weight: pokemon.weight / 10,
      abilities,
      types,
      weaknesses: Array.from(weaknessSet),
      stats,
      evolutions,
      prevPokemon,
      nextPokemon,
    };
  } catch {
    return buildFallbackDetail(id);
  }
}