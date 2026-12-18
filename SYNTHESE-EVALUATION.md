# Synthèse : évaluation Frontend de Trois Cent 60

État au 16.12.2026. Travail interrompu sur demande.

## Demande

1. Lire brief Notion en entier.
2. Vérifier : Open Graph indispensable ou non.
3. Recalculer note Frontend (première estimation jugée trop sévère).

## Avancement

- [x] Brief lu : page principale, checklists repliées, page « Contenus », 11 pages de cours
- [x] Confrontation au code, au `dist`, à Figma
- [x] Note recalculée, retour donné en conversation
- [x] Aucune correction appliquée au projet, aucun commit

## Résultat

| Critère | Poids | 1re estimation | Recalcul |
|---|---:|---:|---:|
| Respect design | 30 % | 4 | **4,5** |
| Structure code | 25 % | 4 | **4,5** |
| Responsive & cross-browser | 25 % | 4 | **4,5** |
| Sémantique HTML | 10 % | 3,5 | **4** |
| Métadonnées | 5 % | 2 | **4** |
| Interactivité | 5 % | 4 | **4,5** |
| **Total** | | **21,5 / 30** | **26 / 30** |
| **Pondéré** | 100 % | **3,85 / 5** | **4,4 / 5 (88 %)** |

Fourchette estimée : 4,1 à 4,6.

## Raisons du recalcul

- Open Graph : absent de checklist Frontend (favicon, titre, description). Enseigné en cours, donc recommandé.
- Contraste, taille des cibles : critères UI, pas Frontend.
- `srcset`, lazy loading, SVG minifié : non exigés. Critère = format web.
- `type="module"` (JS mort en double-clic sur `dist`, Chromium et WebKit) : réglage du starterkit école. Site attendu en ligne.
- Build Linux, noms de fichiers avec `:` : absents de grille et checklist.
- Travail solo : FAQ et newsletter en bonus.

## Points perdus

- Bouton ↓ absent en accueil desktop
- Footer mobile : logo et réseaux inversés (`src/components/footer/footer:mobile.html:16`)
- Carrousel desktop : carte centrale 278 px, Figma 352 (`src/scss/components/homepage/_bot.scss:51`)
- 578 px : carte « une » 546 px, Figma 328
- 1512 px : 3 petites cartes (Figma 4), FAQ 1 colonne (Figma 2), texte article 829 px (Figma 708)
- Fichier vide : `src/scss/components/_card.scss`
- Code mort : `.variables-tst` (`src/scss/_base.scss:26`), `src/scss/tokens/_colors-example.scss` jamais importé
- Deux `h1` en accueil (`src/components/section.html:2`), titre d'article en `h2` (`src/page-article.html:33`)
- Champ e-mail sans label (`src/components/footer/newsletter-sub.html:5`), formulaire en GET par défaut
- « Partager » en `href="#"`, retour en haut de page au clic (`card-article-base.html:30`, `card-article-mini.html:30`, `card-article-media.html:28`, `src/page-article.html:57`)
- Aucune balise Open Graph

## Vu dans brief, peu ou pas compté

- 10 rubriques prévues, 5 dans menu
- Lien « Lire plus tard » absent
- Réponses FAQ fournies dans brief, même réponse affichée 9 fois (`src/components/footer/faq-questions.html`)
- Crédit photo NASA absent de page article
- Paragraphe en double (`src/page-article.html:46-47`), aussi dans Figma

## Hors grille

Clone GitHub : build impossible sur disque sensible à la casse (testé). Git suit `_SPACING.scss`, `main.scss` importe `spacing`. Correctif proposé, non appliqué :

```bash
git mv -f src/scss/tokens/_SPACING.scss src/scss/tokens/_spacing.scss
```

## Non fait / non vérifié

- Site en ligne et zip de rendu
- Note UI et note Méthodologie (seule note Frontend calculée)
- Safari testé via moteur WebKit, Chrome via Brave, Windows non testé
- Cours « Transformer les formats d'image via le terminal » non lu, autres cours secondaires non ouverts

## Repères pour reprendre

- Remise : 16.12 à 12h15 (passée). Dernier commit : `18a7cc0`, 16.12 à 11h54.
- [Brief Notion](https://eikon-imd.notion.site/Mandat-Design-System-M-dia-digital-trois-cent-60-389709599a8180aa84d6ff6e8da11d07)
- [Page « Contenus »](https://eikon-imd.notion.site/Contenus-M-dia-digital-trois-cent-60-3c4709599a8180b99ebcf1c3b4de9cd8)
- [Cours « Métadonnées et favicon »](https://eikon-imd.notion.site/M-tadonn-es-et-favicon-3c7709599a81806fa3fbe6ebf6f48ea8)
- Figma, clé de fichier : `qQKH0hz2FlJvRRl3PahQER`
  - Accueil : 360 `248:2639`, 578 `318:5367`, 1200 `197:3092`, 1512 `259:9698`
  - Article : 360 `328:7544`, 578 `353:8786`, 1200 `353:8280`, 1512 `353:7209`
- Écarts justifiés, à ne pas pénaliser : `src/MODIFICATIONS-FROM-BASE-UID.md`
