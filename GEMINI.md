# L'Explorateur - Blog Personnel

## Project Overview

Ce projet est un blog personnel axé sur la technologie, les réflexions et l'exploration numérique. Il est construit sur une architecture de type générateur de site statique (SSG) pour garantir des performances optimales et un excellent référencement (SEO). 

L'esthétique visuelle est minimaliste, reposante et élégante. Elle met fortement en avant la typographie (police `Inter`) et le confort de lecture. Le design intègre un mode clair (teintes pastel perlées) et un mode sombre (bleu ardoise profond) basculables dynamiquement, ainsi qu'une animation WebGL de fond (nuage de particules subtil et interactif avec la souris).

### Stack Technique Principale
*   **Framework Principal :** [Astro](https://astro.build/) (version 5+)
*   **Styling :** [Tailwind CSS v4](https://tailwindcss.com/)
*   **Composants Interactifs :** [React](https://react.dev/) (pour les "Astro Islands" et le WebGL)
*   **Rendu 3D / WebGL :** [Three.js](https://threejs.org/) & [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction)
*   **Gestion de Contenu :** Markdown et MDX via les Astro Content Collections.

---

## Building and Running

Le projet utilise `npm` comme gestionnaire de paquets. Les scripts principaux sont définis dans le `package.json`.

*   **Démarrer le serveur de développement :**
    ```bash
    npm run dev
    ```
    *(Lance le projet en local avec rechargement à chaud, généralement sur `http://localhost:4321`)*

*   **Compiler le projet pour la production :**
    ```bash
    npm run build
    ```
    *(Génère les fichiers statiques optimisés dans le dossier `dist/`)*

*   **Prévisualiser le build de production :**
    ```bash
    npm run preview
    ```

---

## Development Conventions

### Structure et Contenu
*   **Gestion des Articles :** Les articles doivent être rédigés en Markdown (`.md`) ou MDX (`.mdx`) et placés dans le dossier `src/content/blog/`. Ils sont gérés par le schéma de collection défini dans `src/content.config.ts`.
*   **Composants :** 
    *   Les composants purement UI ou de layout doivent être des composants `.astro` (situés dans `src/components/` et `src/layouts/`).
    *   Les composants nécessitant un état client complexe ou le cycle de vie React (comme le `WebGlBackground.tsx`) doivent être écrits en `.tsx` et hydratés via les directives Astro (ex: `client:load`).

### Charte Graphique & CSS
*   **Variables Globales :** Le projet n'utilise pas de classes utilitaires Tailwind en dur pour les couleurs de fond ou de texte, afin de permettre le changement de thème. Il faut utiliser les variables CSS sémantiques définies dans `src/styles/global.css` :
    *   `var(--bg-color)` : Couleur de fond principale.
    *   `var(--text-color)` : Texte principal.
    *   `var(--text-muted)` : Texte secondaire (plus discret).
    *   `var(--accent-color)` : Couleur d'accentuation (liens, boutons).
    *   `var(--border-color)` : Couleur des bordures et séparateurs.
*   **Thème Dynamique :** Le basculement clair/sombre ajoute ou retire la classe `.dark` sur la balise `<html>`. Le script d'initialisation est présent dans `BaseHead.astro` pour éviter le *flash* visuel au chargement.
*   **Design :** Ne pas utiliser de bordures épaisses ou de styles "brutalistes". Garder les espacements généreux (minimalisme).

### WebGL
*   Le composant `WebGlBackground.tsx` gère le fond animé. Il écoute l'événement DOM `theme-change` pour synchroniser les couleurs des particules et du fond du `<Canvas>` avec le reste de l'interface HTML, assurant une transition fluide sans rechargement de page.