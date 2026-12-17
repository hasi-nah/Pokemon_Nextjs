import { getPokemonPage } from "@/lib/pokemon";
import PokedexClient from "@/components/PokedexClient";

interface HomePageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const parsedPage = Number(params.page);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const { items, totalPages, currentPage } = await getPokemonPage(page);

  return (
    <PokedexClient
      initialItems={items}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}