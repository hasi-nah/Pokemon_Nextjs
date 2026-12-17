"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import type { PokemonListItem } from "@/types/pokemon";
import PokemonCard from "./PokemonCard";

type SortOption = "id-asc" | "id-desc" | "name-asc" | "name-desc";

interface PokedexClientProps {
  initialItems: PokemonListItem[];
  currentPage: number;
  totalPages: number;
}

export default function PokedexClient({
  initialItems,
  currentPage,
  totalPages,
}: PokedexClientProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("id-asc");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  // Suggestions d'autocomplétion (comme sur la capture d'écran)
  const suggestions = useMemo(() => {
    if (!normalizedQuery) return [];
    return initialItems
      .filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          String(p.id).includes(normalizedQuery)
      )
      .slice(0, 6);
  }, [initialItems, normalizedQuery]);

  // Liste filtrée et triée
  const displayedItems = useMemo(() => {
    const filtered = normalizedQuery
      ? initialItems.filter(
          (p) =>
            p.name.toLowerCase().includes(normalizedQuery) ||
            String(p.id).includes(normalizedQuery)
        )
      : initialItems;

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "id-desc":
          return b.id - a.id;
        case "name-asc":
          return a.name.localeCompare(b.name, "fr");
        case "name-desc":
          return b.name.localeCompare(a.name, "fr");
        case "id-asc":
        default:
          return a.id - b.id;
      }
    });
  }, [initialItems, normalizedQuery, sortBy]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    const num = Number(normalizedQuery);
    if (!Number.isNaN(num) && num >= 1 && num <= 1025) {
      router.push(`/pokemon/${num}`);
    }
  };

  return (
    <div>
      {/* Bandeau de recherche sombre (sans le bouton Surprise !) */}
      <section className="bg-[#313131] text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-8 md:grid-cols-2 md:items-center">
          <div className="relative">
            <label
              htmlFor="pokedex-search"
              className="mb-2 block text-2xl font-medium"
            >
              Nom ou numéro
            </label>
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  id="pokedex-search"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                  placeholder="Ex: Tortank ou 9"
                  className="w-full rounded border-2 border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-[#30A7D7]"
                />

                {showSuggestions && suggestions.length > 0 && (
                  <ul className="absolute top-full left-0 z-30 mt-1 w-full overflow-hidden rounded border border-slate-200 bg-white text-slate-700 shadow-lg">
                    {suggestions.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/pokemon/${p.id}`}
                          className="flex items-center justify-between px-3 py-2 text-sm hover:bg-[#30A7D7] hover:text-white"
                        >
                          <span>{p.name}</span>
                          <span className="text-xs opacity-75">
                            #{String(p.id).padStart(4, "0")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="submit"
                aria-label="Rechercher"
                className="flex items-center justify-center rounded bg-[#EE6B2F] px-4 py-2 text-white transition hover:bg-[#da5c22]"
              >
                <Search className="h-5 w-5" />
              </button>
            </form>
            <p className="mt-2 text-xs text-slate-300">
              Utilisez le nom du Pokémon ou son numéro national (1 à 1025).
            </p>
          </div>

          <div className="rounded-md bg-[#4DAD5B] p-4 text-base font-medium shadow">
            Recherchez un Pokémon par son nom ou son numéro de Pokédex national.
          </div>
        </div>
      </section>

      {/* Barre de tri uniquement (sans le bouton Surprise !) */}
      <section className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6">
        <p className="text-sm font-medium text-slate-600">
          Page <span className="font-bold text-slate-900">{currentPage}</span>{" "}
          sur <span className="font-bold text-slate-900">{totalPages}</span> —{" "}
          {displayedItems.length} Pokémon affiché
          {displayedItems.length > 1 ? "s" : ""}
        </p>

        <div className="flex items-center gap-3">
          <label
            htmlFor="sort-select"
            className="text-sm font-semibold text-slate-600"
          >
            Trier par
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded bg-[#313131] px-4 py-2 text-sm font-medium text-white outline-none"
          >
            <option value="id-asc">Numéro le plus bas en 1er</option>
            <option value="id-desc">Numéro le plus élevé en 1er</option>
            <option value="name-asc">A - Z</option>
            <option value="name-desc">Z - A</option>
          </select>
        </div>
      </section>

      {/* Grille des Pokémon */}
      <section className="mx-auto max-w-5xl px-4 pb-10">
        {displayedItems.length === 0 ? (
          <div className="rounded-lg bg-white p-10 text-center text-slate-600 shadow-sm">
            Aucun Pokémon trouvé sur cette page pour « {query} ».
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {displayedItems.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>
        )}

        {/* Pagination par blocs de 100 */}
        <nav
          aria-label="Pagination du Pokédex"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <Link
            href={`/?page=${Math.max(1, currentPage - 1)}`}
            className={`flex items-center gap-1 rounded px-3 py-2 text-sm font-semibold transition ${
              currentPage === 1
                ? "pointer-events-none bg-slate-200 text-slate-400"
                : "bg-[#30A7D7] text-white hover:bg-[#238fb9]"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            Précédent
          </Link>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
            <Link
              key={p}
              href={`/?page=${p}`}
              className={`rounded px-3 py-2 text-sm font-bold transition ${
                p === currentPage
                  ? "bg-[#313131] text-white"
                  : "bg-white text-slate-700 hover:bg-slate-200"
              }`}
            >
              {p}
            </Link>
          ))}

          <Link
            href={`/?page=${Math.min(totalPages, currentPage + 1)}`}
            className={`flex items-center gap-1 rounded px-3 py-2 text-sm font-semibold transition ${
              currentPage === totalPages
                ? "pointer-events-none bg-slate-200 text-slate-400"
                : "bg-[#30A7D7] text-white hover:bg-[#238fb9]"
            }`}
          >
            Suivant
            <ChevronRight className="h-4 w-4" />
          </Link>
        </nav>
      </section>
    </div>
  );
}