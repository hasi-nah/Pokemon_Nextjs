import Link from "next/link";
import Image from "next/image";
import type { PokemonListItem } from "@/types/pokemon";
import { formatPokemonId, TYPE_STYLES } from "@/lib/constants";

interface PokemonCardProps {
  pokemon: PokemonListItem;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      className="group block rounded-lg bg-white p-2 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-md bg-[#F2F2F2]">
        <Image
          src={pokemon.image}
          alt={pokemon.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-3 transition-transform duration-200 group-hover:scale-105"
        />
      </div>

      <div className="px-2 pt-3 pb-2">
        <p className="text-xs font-bold text-[#919191]">
          {formatPokemonId(pokemon.id)}
        </p>
        <h3 className="mt-1 text-lg font-bold text-[#313131]">
          {pokemon.name}
        </h3>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {pokemon.types.map((typeKey) => {
            const style = TYPE_STYLES[typeKey] ?? {
              label: typeKey,
              bg: "bg-slate-400",
              text: "text-white",
            };
            return (
              <span
                key={typeKey}
                className={`rounded px-2.5 py-0.5 text-xs font-semibold ${style.bg} ${style.text}`}
              >
                {style.label}
              </span>
            );
          })}
        </div>
      </div>
    </Link>
  );
}