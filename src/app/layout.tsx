import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pokédex Next.js",
  description: "Pokédex complet développé avec Next.js et TypeScript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#F5F5F5] text-slate-900 antialiased">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-4">
            <Link
              href="/"
              className="text-3xl font-semibold tracking-tight text-[#434343] transition hover:text-[#313131]"
            >
              Pokédex
            </Link>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}