# Plan d'Architecture: Blog Tech "Blue Dawn Style"

## 1. Background & Motivation
Le projet consiste à créer un blog personnel orienté tech et sujets variés. L'objectif principal, au-delà de la publication d'articles, est de proposer une **charte graphique très marquée et exigeante**, inspirée d'esthétiques comme celles de *Blue Dawn*, *Oklou* et *Armin Ronacher*. Le visuel doit jouer sur une association de blanc et de bleu très saturé, le tout avec un effet de pixélisation global, créant une atmosphère unique, à la fois rétro, cyberpunk et minimaliste.

## 2. Scope & Impact
*   Mise en place d'un socle de site statique (SSG) ultra-performant.
*   Intégration d'un pipeline de contenu basé sur des fichiers locaux (Markdown/MDX).
*   Développement d'un système visuel complexe utilisant WebGL pour appliquer des filtres graphiques (shaders) sur l'ensemble du site.

## 3. Proposed Solution (Tech Stack)
*   **Framework Principal:** **Astro** (Choisi pour ses performances imbattables sur la génération de sites de contenu).
*   **Rendu Visuel & Effets:** **WebGL via React Three Fiber (R3F) & Three.js**. Un composant React sera monté par Astro en arrière-plan pour gérer un shader (Post-Processing) simulant la saturation et la pixélisation globale.
*   **Stylisation des Composants:** **Tailwind CSS** (Pour gérer les layouts, la typographie et les couleurs de base avant que le shader ne prenne le relais).
*   **Gestion de Contenu:** **Astro Content Collections + MDX**. Permet d'écrire des articles en Markdown tout en pouvant y injecter des composants interactifs (React/Astro) si besoin.

## 4. Implementation Steps

### Phase 1: Initialisation & Outils
0.  **Documentation :** Sauvegarder ce plan d'architecture dans un fichier `ARCHI.MD` à la racine du projet.
1.  Créer un nouveau projet Astro (profil "blog" ou "empty").
2.  Ajouter les intégrations nécessaires : `@astrojs/react`, `@astrojs/tailwind`, `@astrojs/mdx`.
3.  Installer les dépendances WebGL : `three`, `@react-three/fiber`, `@react-three/drei`.

### Phase 2: Système de Contenu (Le Cœur du Blog)
1.  Configurer les `content collections` dans `src/content/config.ts` pour définir le schéma des articles (titre, date, tags, image de couverture).
2.  Créer la page de liste des articles (`src/pages/index.astro` ou `src/pages/blog/index.astro`).
3.  Créer le template dynamique pour lire un article (`src/pages/blog/[slug].astro`).

### Phase 3: Le Visuel (WebGL & Shaders)
1.  Définir la palette de couleurs dans la configuration Tailwind (Blanc pur `#FFFFFF` et Bleu saturé électrique, ex: `#0000FF` ou `#0022FF`).
2.  Créer un composant React global `<WebGlBackground />` qui s'affichera derrière (ou par-dessus avec un mode de fusion) le contenu du site.
3.  Écrire un Custom Shader (GLSL) pour créer l'effet :
    *   **Pixélisation** : Réduction de la résolution de rendu (Render Target).
    *   **Saturation/Dithering** : Effet de trame ou saturation extrême du canal bleu.
4.  Intégrer ce composant dans le Layout principal d'Astro avec la directive `client:load` ou `client:idle`.

### Phase 4: Typographie & UI
1.  Intégrer une police d'écriture type "Pixel" ou "Terminal" (ex: *VT323*, *IBM Plex Mono*, ou une custom webfont).
2.  Designer l'interface des articles : grand confort de lecture, contraste fort, bordures nettes ("Neo-Brutalisme").

## 5. Verification & Testing
*   **Performances:** S'assurer que le rendu WebGL ne bloque pas le défilement (scroll) ni la navigation. Vérifier les scores Lighthouse.
*   **Responsive:** L'effet shader doit s'adapter aux différentes résolutions d'écrans (mobiles, tablettes).
*   **Contenu:** Vérifier que le formatage MDX (code blocks, titres, listes) s'affiche correctement avec le style imposé.

## 6. Migration & Rollback
*   Le projet sera versionné via Git. Si l'approche WebGL s'avère trop coûteuse en performances, un *fallback* (plan de secours) sera prévu utilisant uniquement des filtres CSS standards (`filter: saturate() blur()` et `image-rendering`) pour émuler l'effet à moindre coût.