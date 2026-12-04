# PROJECT_MAP — Portfolio Léonin Charron

Site 100 % statique (HTML / CSS / JS natif, aucune dépendance installée).
Dépôt : https://github.com/shynix145/PorteFolio

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page unique : nav, accueil (carte 3D), À propos, Projets, Contact, footer. Petit script inline dans le `<head>` qui applique le thème jour/nuit avant l'affichage. |
| `assets/reset.css` | Remise à zéro des styles navigateur (remplace Tailwind CDN). Chargé en premier. |
| `assets/style.css` | Style des cartes « Pokémon » : 3D, faces, en-tête, attaques, holo. |
| `assets/hero.css` | Variables de couleurs (jour/nuit, `--star`), `body`, nav, section d'accueil. |
| `assets/sections.css` | Nav, sections À propos, Projets (grille, distribution), Contact, footer, bouton thème. |
| `assets/js/script.js` | Carte 3D de l'accueil (inclinaison, retournement), défilement doux vers les ancres, nav active, bouton jour/nuit (`localStorage.theme`), apparition `.reveal` au défilement, année du footer. |
| `assets/js/project.js` | Liste `projects` + couleur unique `CARD_THEME` (gris clair, bouton anthracite) → génère les cartes projets (texte échappé avec `escapeHtml`), affichées face visible. Clic = ouvre le projet. Reflet holo au survol. |
| `assets/js/contact.js` | Formulaire → API Web3Forms (`WEB3FORMS_KEY`, publique par design). Anti-spam `botcheck`. |
| `assets/img/` | `codeur.jpeg` (carte accueil), `codeur.webp` (projets), `back-cartes-internationales.webp` (dos de carte). |
| `_backup/` | Sauvegardes avant modifications (ignoré par Git). |

## Ressources externes
- Google Fonts (CSS) : Unbounded (titres, `--font-display`) + Space Grotesk (texte, `--font-body`).
- API Web3Forms (envoi du formulaire).

## À faire
- Remplir les 6 projets (`project.js`) : vrais titres, descriptions, captures et liens (aujourd'hui « Projet 1… », `example.com`).
- Vérifier `assets/img/cv-leonin.pdf` (le lien du bouton CV pointe dessus).

## Dernières modifications
- **2026-12-04** — `project.js` : toutes les cartes projets en une seule couleur sobre (`CARD_THEME`), palette `COLORS` et champ `theme` supprimés. Sauvegarde : `_backup/2026-12-04_projets-une-couleur/`.
- **2026-12-04** — Cartes projets : plus de retournement (plus de dos de carte, plus de bouton « Tout retourner »), elles s'affichent face visible. Fond étoilé retiré (`<canvas>`, `background.js` déplacé dans la sauvegarde, CSS `#bg-canvas`). Fichiers : `index.html`, `project.js`, `script.js`, `style.css`, `sections.css`. Sauvegarde : `_backup/2026-12-04_sans-retournement-ni-fond/`.
- **2026-12-04** — `index.html`, `project.js`, `hero.css`, `sections.css` : textes réécrits plus simplement (moins « générés »). Retirés : badge « Disponible », pastilles de techno, sous-titre À propos, compteur de cartes, point coloré du logo, style bouton du lien Contact. Corrigés : bouton « Voir mes projets » (→ `#projets`) et lien LinkedIn. Sauvegarde : `_backup/2026-12-04_moins-ia/`.
- **2026-12-03** — `index.html`, `assets/hero.css`, `assets/style.css` : nouvelles polices Unbounded + Space Grotesk. Grand titre réduit (`clamp(2.3rem, 4.9vw, 3.9rem)`) car Unbounded est ~40 % plus large ; `.move-text` en `letter-spacing: -0.04em` pour que le texte tienne dans les cartes. Sauvegarde : `_backup/2026-12-03_polices/`.
- **2026-12-03** — `index.html`, `assets/reset.css` (nouveau) : suppression du script Tailwind CDN (JS externe), remplacé par un reset CSS local au rendu identique. Ajout de `.gitignore` et de ce fichier.
