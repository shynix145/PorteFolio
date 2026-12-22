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
| `assets/js/project.js` | Liste `projects` + couleur unique `CARD_THEME` → génère les cartes projets (`<article>`, texte échappé avec `escapeHtml`). Champs : `title`, `type`, `year`, `image`, `description`, `role` (facultatif, ligne « Mon rôle »), `techs`, `url` (bouton « Voir le projet »), `codeUrl` (facultatif, bouton « Voir le code »). Cartes avec lien `example.com` cachées. Reflet holo au survol. |
| `assets/js/contact.js` | Formulaire → API Web3Forms (`WEB3FORMS_KEY`, publique par design). Anti-spam `botcheck`. |
| `assets/img/` | `codeur.jpeg` (carte accueil), `codeur.webp` (projets), `projetstudio-uply.webp` (carte ProjetStudio : capture du badge Uply, 800×400, vue large), `projetstudio-uply.svg` (ancien aperçu logo, plus utilisé), `capsule-temporelle.webp` (carte Capsule temporelle : capture du mur), `location-velo.webp` (carte Location de vélos : capture du catalogue), `back-cartes-internationales.webp` (dos de carte). |
| `_backup/` | Sauvegardes avant modifications (ignoré par Git). |

## Ressources externes
- Google Fonts (CSS) : Unbounded (titres, `--font-display`) + Space Grotesk (texte, `--font-body`).
- API Web3Forms (envoi du formulaire).

## À faire
- Remplir les projets 4 à 6 (`project.js`, cachés tant que leur lien est `example.com`) : vrais titres, descriptions, captures et liens (aujourd'hui « Projet 4… », `example.com`). Faits : 1 = ProjetStudio, 2 = Capsule temporelle, 3 = Location de vélos.
- Vérifier `assets/img/cv-leonin.pdf` (le lien du bouton CV pointe dessus).

## Dernières modifications
- **2026-12-22** — `style.css` : sur la carte d'accueil (`.is-fullart`), le premier bloc de texte (`.card-art + .move`) prend le `margin-top: auto` qu'avait la ligne supprimée → le texte reste en bas, le personnage visible en haut. Sauvegarde : `_backup/2026-12-22_ligne-taille-poids/style.css`.
- **2026-12-22** — `index.html` : carte de l'accueil, ligne « N° 385 Pokémon Souhait / Taille / Poids » (`.card-info`) supprimée ; illustration `codeur.jpeg` gardée. Sauvegarde : `_backup/2026-12-22_ligne-taille-poids/`.
- **2026-12-22** — Retours pour le stage. `index.html` : domaine « Développement web back-end / data », date « 26 avril 2027 » (accueil + fiche), sous-titre Projets, logo nav avec `<span class="nav-logo-last">`. `project.js` : carte 1 renommée **Uply** + champ `role` (« Mon rôle »), champ `codeUrl` → bouton « Voir le code » (Uply → github.com/shynix145/ProjetStudio, Capsule → github.com/shynix145/CapsulePhp ; Location de vélos sans dépôt Git, donc pas de bouton) ; carte passée de `<a>` à `<article>` (un lien ne peut pas en contenir un autre). `style.css` : texte des cartes agrandi (description 0.56→0.72rem, bandeau 0.4→0.58rem, étiquettes 0.6→0.7rem), boutons `.project-actions`. `sections.css` : sur mobile (≤480px) « À propos » n'est plus masqué, le nom « Charron » du logo l'est à la place. Testé à 1300, 430, 375 et 320px. Sauvegarde : `_backup/2026-12-22_retours-stage/`.
- **2026-12-22** — `assets/img/projetstudio-uply.webp` : image dézoomée (cordon + badge entier + phrase du site), recadrée en 800×400 (format 2:1 de la zone image des cartes, donc plus de recadrage par `object-fit: cover`). Aucun code modifié. Sauvegarde : `_backup/2026-12-22_dezoom-projetstudio/`.
- **2026-12-18** — `project.js` : les cartes vides (Projet 4 à 6, lien `example.com`) sont cachées ; numérotation des cartes sur le nombre affiché (D1/3…). Sauvegarde : `_backup/2026-12-18_cacher-cartes-vides/`.
- **2026-12-18** — `project.js` : carte 3 remplacée par **Location de vélos** (PHP POO / MVC, `htdocs/POO/projet-location-velo`), lien http://velolocation.infinityfree.me/, image `assets/img/location-velo.webp` (capture du catalogue, 800×500). Sauvegarde : `_backup/2026-12-18_ajout-location-velo/`.
- **2026-12-16** — `project.js` : carte 2 remplacée par **Capsule temporelle** (projet solo PHP POO / MVC, `htdocs/POO/CapsuleD2`), lien https://capsule.infinityfreeapp.com/?i=1, image `assets/img/capsule-temporelle.webp` (capture du mur, 800×500). Sauvegarde : `_backup/2026-12-16_ajout-capsule/`.
- **2026-12-16** — `project.js` : image de la carte ProjetStudio remplacée par une capture du site (`assets/img/projetstudio-uply.webp`, 800×500, recadrée sur le badge). Sauvegarde : `_backup/2026-12-16_capture-projetstudio/`.
- **2026-12-16** — `project.js` : carte 1 remplacée par **ProjetStudio** (Uply, « Adopte un étudiant », projet d'équipe PHP MVC), lien vers https://uply.infinityfreeapp.com/. Nouvelle image `assets/img/projetstudio-uply.svg` (logo blanc repris de ProjetStudio). Sauvegarde : `_backup/2026-12-16_ajout-projetstudio/`.
- **2026-12-04** — `project.js` : toutes les cartes projets en une seule couleur sobre (`CARD_THEME`), palette `COLORS` et champ `theme` supprimés. Sauvegarde : `_backup/2026-12-04_projets-une-couleur/`.
- **2026-12-04** — Cartes projets : plus de retournement (plus de dos de carte, plus de bouton « Tout retourner »), elles s'affichent face visible. Fond étoilé retiré (`<canvas>`, `background.js` déplacé dans la sauvegarde, CSS `#bg-canvas`). Fichiers : `index.html`, `project.js`, `script.js`, `style.css`, `sections.css`. Sauvegarde : `_backup/2026-12-04_sans-retournement-ni-fond/`.
- **2026-12-04** — `index.html`, `project.js`, `hero.css`, `sections.css` : textes réécrits plus simplement (moins « générés »). Retirés : badge « Disponible », pastilles de techno, sous-titre À propos, compteur de cartes, point coloré du logo, style bouton du lien Contact. Corrigés : bouton « Voir mes projets » (→ `#projets`) et lien LinkedIn. Sauvegarde : `_backup/2026-12-04_moins-ia/`.
- **2026-12-03** — `index.html`, `assets/hero.css`, `assets/style.css` : nouvelles polices Unbounded + Space Grotesk. Grand titre réduit (`clamp(2.3rem, 4.9vw, 3.9rem)`) car Unbounded est ~40 % plus large ; `.move-text` en `letter-spacing: -0.04em` pour que le texte tienne dans les cartes. Sauvegarde : `_backup/2026-12-03_polices/`.
- **2026-12-03** — `index.html`, `assets/reset.css` (nouveau) : suppression du script Tailwind CDN (JS externe), remplacé par un reset CSS local au rendu identique. Ajout de `.gitignore` et de ce fichier.
