<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->




# AGENTS.md — Règles du projet Pokédex Next.js

## 1. Présentation du projet
- **Nom** : `pokedex-nextjs`
- **Objectif** : Application web Pokédex affichant les Pokémon depuis la PokéAPI (`https://pokeapi.co/api/v2/pokemon`), migrée depuis Vite/React vers Next.js (App Router).
- **Langue du projet** : Français (textes d'interface, commentaires et explications en français).

## 2. Stack technique et structure
- **Framework** : Next.js (App Router) en **JavaScript** (`.js` / `.jsx`), sans TypeScript.
- **Styles** : CSS pur dans `src/app/globals.css` (ne pas introduire Tailwind CSS ni de bibliothèques CSS externes sans demande explicite).
- **Arborescence** :
  - `public/pokenmon.jpg` : image de bannière latérale (desktop) / haute (mobile), référencée via `/pokenmon.jpg`.
  - `src/app/layout.js` : layout racine (`RootLayout`), métadonnées et import de `globals.css`.
  - `src/app/globals.css` : styles globaux, thème sombre (`#1e1e24`), cartes blanches, badges de types et règles responsive mobile.
  - `src/app/page.js` : page principale du Pokédex (`'use client'`, récupération des données PokéAPI, affichage des cartes).

## 3. Conventions de code et UI
- **Composants client** : ajouter `'use client';` en première ligne uniquement dans les fichiers qui utilisent des hooks React (`useState`, `useEffect`, etc.) ou des événements interactifs.
- **Identité visuelle à préserver** :
  - Fond principal sombre (`#1e1e24`), cartes blanches (`#ffffff`) avec coins arrondis (`16px`) et ombre légère.
  - Couleurs des types définies dans l'objet `TYPE_COLORS`.
  - Formatage de l'ID Pokémon sur 4 chiffres précédé de `#` (ex. `#0001`).
- **Responsive obligatoire** :
  - Desktop (`> 768px`) : bannière fixe à gauche (`340px`) + grille décalée (`margin-left: 370px`).
  - Mobile (`<= 768px`) : bannière pleine largeur en haut (`height: 200px`) + grille sur 2 colonnes (1 colonne sous `380px`).

## 4. Commandes essentielles
Toujours exécuter les commandes depuis le dossier `pokedex-nextjs/` :
- **Développement** : `npm run dev` (serveur local sur `http://localhost:3000`)
- **Build de production** : `npm run build`
- **Vérification du code** : `npm run lint`

## 5. Règles pour l'assistant IA
- Fournir des **fichiers complets** prêts à copier-coller plutôt que des extraits partiels ambigus.
- Ne jamais casser les fonctionnalités existantes ni le rendu responsive mobile lors de l'ajout d'une nouvelle fonctionnalité (recherche, filtre par type, modale de détails, pagination).
- Expliquer clairement la logique, les choix Next.js et, lorsque demandé, chaque ligne ou bloc important de code.