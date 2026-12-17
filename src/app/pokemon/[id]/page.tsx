import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { getPokemonDetail } from "@/lib/pokemon";
import { formatPokemonId, TYPE_STYLES } from "@/lib/constants";

interface PokemonDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PokemonDetailPage({
  params,
}: PokemonDetailPageProps) {
  const { id } = await params;
  const pokemon = await getPokemonDetail(Number(id));

  if (!pokemon) {
    notFound();
  }

  return (
    <div className="pb-16">
      {}
      <div className="bg-[#919191] text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 divide-x divide-white/20">
          {pokemon.prevPokemon ? (
            <Link
              href={`/pokemon/${pokemon.prevPokemon.id}`}
              className="flex items-center gap-3 px-4 py-4 font-bold transition hover:bg-[#30A7D7]"
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="text-slate-200">
                {formatPokemonId(pokemon.prevPokemon.id)}
              </span>
              <span className="hidden sm:inline">{pokemon.prevPokemon.name}</span>
            </Link>
          ) : (
            <div />
          )}

          {pokemon.nextPokemon ? (
            <Link
              href={`/pokemon/${pokemon.nextPokemon.id}`}
              className="flex items-center justify-end gap-3 px-4 py-4 font-bold transition hover:bg-[#30A7D7]"
            >
              <span className="hidden sm:inline">{pokemon.nextPokemon.name}</span>
              <span className="text-slate-200">
                {formatPokemonId(pokemon.nextPokemon.id)}
              </span>
              <ChevronRight className="h-5 w-5" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Contenu principal */}
      <div className="mx-auto max-w-5xl bg-white px-4 py-8 shadow-sm sm:px-8">
        <h1 className="mb-8 text-center text-3xl font-bold text-[#212121] sm:text-4xl">
          {pokemon.name}{" "}
          <span className="font-semibold text-[#616161]">
            {formatPokemonId(pokemon.id)}
          </span>
        </h1>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Colonne gauche : Image + Stats de base */}
          <div className="space-y-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#F2F2F2]">
              <Image
                src={pokemon.image}
                alt={pokemon.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-8"
              />
            </div>

            <div className="rounded-lg bg-[#A4A4A4] p-5 text-white">
              <h2 className="mb-4 text-lg font-bold text-[#212121]">
                Stats de base
              </h2>
              <div className="space-y-3">
                {pokemon.stats.map((stat) => {
                  const percent = Math.min(100, Math.round((stat.value / 180) * 100));
                  return (
                    <div key={stat.name}>
                      <div className="mb-1 flex justify-between text-xs font-bold text-[#212121]">
                        <span>{stat.label}</span>
                        <span>{stat.value}</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded bg-white/80">
                        <div
                          className="h-full bg-[#30A7D7] transition-all"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Colonne droite : Description + Carte bleue + Type + Faiblesses */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-[#212121]">
              {pokemon.description}
            </p>

            <div className="grid grid-cols-2 gap-6 rounded-lg bg-[#30A7D7] p-6 text-white">
              <div>
                <p className="text-sm font-semibold text-white/80">Taille</p>
                <p className="mt-1 text-lg font-bold">
                  {pokemon.height.toFixed(1).replace(".", ",")} m
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-white/80">Catégorie</p>
                <p className="mt-1 text-lg font-bold">{pokemon.category}</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-white/80">Poids</p>
                <p className="mt-1 text-lg font-bold">
                  {pokemon.weight.toFixed(1).replace(".", ",")} kg
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-white/80">Talent(s)</p>
                <p className="mt-1 text-lg font-bold">
                  {pokemon.abilities.join(", ")}
                </p>
              </div>
            </div>

            <div>
              <h2 className="mb-2 text-lg font-bold text-[#212121]">Type</h2>
              <div className="flex flex-wrap gap-2">
                {pokemon.types.map((typeKey) => {
                  const style = TYPE_STYLES[typeKey] ?? {
                    label: typeKey,
                    bg: "bg-slate-400",
                    text: "text-white",
                  };
                  return (
                    <span
                      key={typeKey}
                      className={`rounded px-5 py-1.5 text-sm font-semibold ${style.bg} ${style.text}`}
                    >
                      {style.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="mb-2 text-lg font-bold text-[#212121]">
                Faiblesse(s)
              </h2>
              <div className="flex flex-wrap gap-2">
                {pokemon.weaknesses.map((typeKey) => {
                  const style = TYPE_STYLES[typeKey] ?? {
                    label: typeKey,
                    bg: "bg-slate-400",
                    text: "text-white",
                  };
                  return (
                    <span
                      key={typeKey}
                      className={`rounded px-5 py-1.5 text-sm font-semibold ${style.bg} ${style.text}`}
                    >
                      {style.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Section Évolutions */}
        {pokemon.evolutions.length > 0 && (
          <section className="mt-12 rounded-lg bg-[#424242] p-6 text-white">
            <h2 className="mb-6 text-xl font-bold">Évolutions</h2>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {pokemon.evolutions.map((evo, index) => (
                <div key={evo.id} className="flex items-center gap-6">
                  <Link
                    href={`/pokemon/${evo.id}`}
                    className="group flex flex-col items-center text-center"
                  >
                    <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-[#616161] shadow-md transition group-hover:scale-105">
                      <Image
                        src={evo.image}
                        alt={evo.name}
                        fill
                        sizes="128px"
                        className="object-contain p-3"
                      />
                    </div>
                    <p className="mt-3 font-bold">
                      {evo.name}{" "}
                      <span className="text-sm font-normal text-slate-300">
                        {formatPokemonId(evo.id)}
                      </span>
                    </p>
                    <div className="mt-1.5 flex gap-1.5">
                      {evo.types.map((typeKey) => {
                        const style = TYPE_STYLES[typeKey] ?? {
                          label: typeKey,
                          bg: "bg-slate-400",
                          text: "text-white",
                        };
                        return (
                          <span
                            key={typeKey}
                            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${style.bg} ${style.text}`}
                          >
                            {style.label}
                          </span>
                        );
                      })}
                    </div>
                  </Link>

                  {index < pokemon.evolutions.length - 1 && (
                    <ArrowRight className="hidden h-7 w-7 text-white sm:block" />
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bouton retour */}
        <div className="mt-8 flex justify-end">
          <Link
            href="/"
            className="rounded bg-[#EE6B2F] px-6 py-3 font-bold text-white transition hover:bg-[#da5c22]"
          >
            Plus de Pokémon
          </Link>
        </div>
      </div>
    </div>
  );
}