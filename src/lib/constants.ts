export const POKEMON_PER_PAGE = 100;
export const TOTAL_POKEMON = 1025;

export const TYPE_STYLES: Record<
  string,
  { label: string; bg: string; text: string }
> = {
  normal: { label: "Normal", bg: "bg-[#A4ACAF]", text: "text-slate-900" },
  fire: { label: "Feu", bg: "bg-[#FD7D24]", text: "text-white" },
  water: { label: "Eau", bg: "bg-[#4592C4]", text: "text-white" },
  grass: { label: "Plante", bg: "bg-[#9BCC50]", text: "text-slate-900" },
  electric: { label: "Électrik", bg: "bg-[#EED535]", text: "text-slate-900" },
  ice: { label: "Glace", bg: "bg-[#51C4E7]", text: "text-slate-900" },
  fighting: { label: "Combat", bg: "bg-[#D56723]", text: "text-white" },
  poison: { label: "Poison", bg: "bg-[#B97FC9]", text: "text-white" },
  ground: { label: "Sol", bg: "bg-[#AB9842]", text: "text-white" },
  flying: { label: "Vol", bg: "bg-[#3DC7EF]", text: "text-slate-900" },
  psychic: { label: "Psy", bg: "bg-[#F366B9]", text: "text-white" },
  bug: { label: "Insecte", bg: "bg-[#729F3F]", text: "text-white" },
  rock: { label: "Roche", bg: "bg-[#A38C21]", text: "text-white" },
  ghost: { label: "Spectre", bg: "bg-[#7B62A3]", text: "text-white" },
  dragon: { label: "Dragon", bg: "bg-[#53A4CF]", text: "text-white" },
  dark: { label: "Ténèbres", bg: "bg-[#707070]", text: "text-white" },
  steel: { label: "Acier", bg: "bg-[#9EB7B8]", text: "text-slate-900" },
  fairy: { label: "Fée", bg: "bg-[#FDB9E9]", text: "text-slate-900" },
};

export const STAT_LABELS: Record<string, string> = {
  hp: "PV",
  attack: "Attaque",
  defense: "Défense",
  "special-attack": "Attaque Spéciale",
  "special-defense": "Défense Spéciale",
  speed: "Vitesse",
};

export function formatPokemonId(id: number): string {
  return `N° ${String(id).padStart(4, "0")}`;
}