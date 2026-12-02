# Figma → SCSS : styles et variables utilisés

**Source** : fichier Figma `DS-MAIN` (`qQKH0hz2FlJvRRl3PahQER`), page `DESIGN/homepage` et `DESIGN/page-article`.
**Interfaces analysées** (calques imbriqués dans les instances inclus) :
- `homepage:mobile-360px` (248:2639)
- `homepage:1200px` (197:3092)
- `page-article:mobile:360px` (328:7544, largeur 360 px ; le cadre homonyme de 578 px est exclu)
- `page-article:desktop:1200px` (353:8280)

**Légende** : `[H]` utilisé dans homepage · `[A]` utilisé dans page-article · `[NEW]` absent des fichiers `_colors.scss` / `_fonts.scss` / `_padding.scss` actuels · ` ` déjà présent.
Format repris de `_colors.scss` (teinte `--xxx-nnn` puis alias sémantique `--c-…`), de `_fonts.scss` (`@font-face`, `--font-…`, classes de style de texte) et de `_padding.scss` (variables dans `:root`).

> Aucun autre fichier du projet n'a été modifié. Ce document est un relevé, à copier ensuite dans `src/scss/tokens/`.

---

## 1. Couleurs (styles de remplissage et de contour Figma)

Aucune variable de couleur n'existe dans Figma : toutes les couleurs sont des **styles**. Aucun style d'effet (ombre) ni de grille n'est utilisé dans ces 4 interfaces.

| Style Figma | Hex | Usage | Rôle | État |
|---|---|---|---|---|
| `neu360/brand/main-A` | `#FFA552` | fond [H][A] | primaire A (orange) |   |
| `neu360/brand/main-B` | `#B8A9FA` | fond [H][A] | primaire B (violet) |   |
| `neu360/brand/secondary-A-1000` | `#FFFDF5` | fond [H][A] | secondaire A (blanc cassé) |   |
| `neu360/brand/secondary-B-000` | `#000000` | fond + contour [H][A] | secondaire B (noir) |   |
| `neu360/brand/secondary-B-250` | `#404040` | fond + contour [H][A] | secondaire B |   |
| `neu360/brand/secondary-B-300` | `#4D4D4D` | fond [H][A] | secondaire B | [NEW] |
| `neu360/brand/secondary-B-500` | `#808080` | contour [A] | secondaire B |   |
| `neu360/brand/secondary-B-600` | `#999999` | fond + contour [H][A] | secondaire B | [NEW] |
| `neu360/brand/pink-media-80` | `#F5A3DA` | fond [H][A] | rose média (80 %) | [NEW] |
| `neu360/accents-rubriques/red-culture` | `#FF6B6B` | non utilisé ici | rubrique Culture |   |
| `neu360/accents-rubriques/blue-sciences` | `#74B9FF` | fond [A] | rubrique Sciences |   |
| `neu360/accents-rubriques/green-santé` | `#88D498` | fond [H] | rubrique Santé |   |
| `neu360/accents-rubriques/yellow-technologies` | `#FFD23F` | non utilisé ici | rubrique Technologies |   |
| `neu360/accents-rubriques/grey-économie` | `#A39F8F` | non utilisé ici | rubrique Économie |   |
| `neu360/img-col-filter/red-culture` | `#FF6B6B` à 60 % | non utilisé ici | filtre rubrique Culture | [NEW] |
| `neu360/img-col-filter/blue-sciences` | `#74B9FF` à 60 % | filtre image [A] | filtre rubrique Sciences | [NEW] |
| `neu360/img-col-filter/green-santé` | `#88D498` à 60 % | filtre image [H] | filtre rubrique Santé | [NEW] |
| `neu360/img-col-filter/yellow-technologies` | `#FFD23F` à 60 % | non utilisé ici | filtre rubrique Technologies | [NEW] |
| `neu360/img-col-filter/grey-économie` | `#A39F8F` à 60 % | non utilisé ici | filtre rubrique Économie | [NEW] |

Les 5 rubriques des styles `accents-rubriques` et `img-col-filter` sont reprises, y compris celles non utilisées dans les 4 interfaces. Non relevé : `secondary-A-800`.

### SCSS (même écriture que `_colors.scss`)

```scss
:root {                                         //BRAND COLORS
  --orange-500: #FFA552;                      //brand primary color-A -> tint                       
  --violet-500: #B8A9FA;                      //brand primary color-B -> tint                        
  --c-brand-prim-A: var(--orange-500);          //brand primary color-A                               
  --c-brand-prim-B: var(--violet-500);          //brand primary color-B                               
  --white-1000: #FFFDF5;                      //brand secondary color-A-1000 -> tint                 
  --black-000: #000000;                       //brand secondary color-B-000 -> tint                  
  --black-250: #404040;                       //brand secondary color-B-250 -> tint                  
  --black-300: #4D4D4D;                       //brand secondary color-B-300 -> tint                 [NEW]
  --black-500: #808080;                       //brand secondary color-B-500 -> tint                  
  --black-600: #999999;                       //brand secondary color-B-600 -> tint                 [NEW]
  --c-brand-sec-A-1000: var(--white-1000);     //brand secondary color-A-1000                        
  --c-brand-sec-B-000: var(--black-000);       //brand secondary color-B-000                         
  --c-brand-sec-B-250: var(--black-250);       //brand secondary color-B-250                         
  --c-brand-sec-B-300: var(--black-300);       //brand secondary color-B-300                        [NEW]
  --c-brand-sec-B-500: var(--black-500);       //brand secondary color-B-500                         
  --c-brand-sec-B-600: var(--black-600);       //brand secondary color-B-600                        [NEW]
  --pink-80: #F5A3DA;                         //brand pink-media-80 -> tint                         [NEW]
  --c-brand-pink-media-80: var(--pink-80);      //brand pink-media-80                                [NEW]

                                                //ACCENT COLORS/RUBRIQUES
  --red-500: #FF6B6B;                         //red-culture -> tint                                  
  --c-acc-culture: var(--red-500);              //red-culture                                         
  --blue-500: #74B9FF;                        //blue-sciences -> tint                                
  --c-acc-sciences: var(--blue-500);            //blue-sciences                                       
  --green-500: #88D498;                       //green-health -> tint (Figma : « green-santé »)       
  --c-acc-health: var(--green-500);             //green-health                                        
  --yellow-500: #FFD23F;                      //yellow-technologies -> tint                          
  --c-acc-technologies: var(--yellow-500);      //yellow-technologies                                 
  --grey-500: #A39F8F;                        //grey-economy -> tint (Figma : « grey-économie »)     
  --c-acc-economy: var(--grey-500);             //grey-economy                                        

                                                //IMAGE COLOR FILTERS (accent à 60 % d'opacité)
  --c-img-filter-culture: rgb(255 107 107 / 60%);       //red-culture filter                         [NEW]
  --c-img-filter-sciences: rgb(116 185 255 / 60%);      //blue-sciences filter                       [NEW]
  --c-img-filter-health: rgb(136 212 152 / 60%);        //green-health filter (Figma : « green-santé ») [NEW]
  --c-img-filter-technologies: rgb(255 210 63 / 60%);   //yellow-technologies filter                 [NEW]
  --c-img-filter-economy: rgb(163 159 143 / 60%);       //grey-economy filter (Figma : « grey-économie ») [NEW]
}
```

---

## 2. Familles de polices

| Police Figma | Graisse | Utilisée par | État |
|---|---|---|---|
| Bebas Neue | Regular (400) | `header-4XS-alt` … `header-M-alt-thin` |   (`--font-bebas`) |
| Archivo | Black (900) | `header-3XS`, `header-2XS`, `header-XS`, `header-S` | [NEW] fichier à ajouter |
| Archivo | SemiBold (600) | `header-2XS-light` | [NEW] fichier à ajouter |
| Archivo | SemiBold Italic (600) | `header-4XS-it-light` | [NEW] fichier à ajouter (ou `archivo-italic.ttf` existant) |
| Newsreader | Medium (500) | `paragraph-XS-heavy` | [NEW] fichier à ajouter |

### SCSS (même écriture que `_fonts.scss`)

```scss
@font-face {                                                                //FONT-FAMILIES
	font-family: "Bebas";                                                     // 
	src: url("../assets/fonts/bebas-regular.ttf") format("truetype");
}
@font-face {
	font-family: "Archivo Black";                                             //[NEW] [!!!] fichier archivo-black.ttf absent de assets/fonts
	src: url("../assets/fonts/archivo-black.ttf") format("truetype");
}
@font-face {
	font-family: "Archivo SemiBold Italic";                                   //[NEW] titre « rubriques » (header:active) [!!!] fichier archivo-semibold-italic.ttf absent de assets/fonts
	src: url("../assets/fonts/archivo-semibold-italic.ttf") format("truetype");
	font-style: italic;
}
@font-face {
	font-family: "Archivo SemiBold";                                          //[NEW] [!!!] fichier archivo-semibold.ttf absent de assets/fonts
	src: url("../assets/fonts/archivo-semibold.ttf") format("truetype");
}
@font-face {
	font-family: "Newsreader Medium";                                         //[NEW] [!!!] fichier newsreader-medium.ttf absent de assets/fonts
	src: url("../assets/fonts/newsreader-medium.ttf") format("truetype");
}

:root {
	--font-bebas: "Bebas", sans-serif;                                        // 
	--font-archivo-black: "Archivo Black", sans-serif;                        //[NEW]
	--font-archivo-semibold: "Archivo SemiBold", sans-serif;                  //[NEW]
	--font-archivo-semibold-italic: "Archivo SemiBold Italic", sans-serif;    //[NEW]
	--font-newsreader-medium: "Newsreader Medium", serif;                     //[NEW]
}
```

---

## 3. Styles de texte (14 utilisés + 1 du header actif)

Tous portent le préfixe Figma `desktop+mobile/` : un seul style pour les deux formats. Tous ont `letter-spacing` 3 %, aucune casse imposée, aucun espacement de paragraphe. Interligne « Auto » Figma = `normal` en CSS.

| Style Figma | Police | Taille | Interligne | Décoration | Usage |
|---|---|---|---|---|---|
| `header-4XS-alt` | Bebas Neue Regular | 14 px | auto | — | [H][A] |
| `header-4XS-it-light` | Archivo SemiBold Italic | 14 px | 150 % | — | titre « rubriques » du menu burger actif (`header:active`), pas encore dans les 4 interfaces |
| `header-3XS-alt` | Bebas Neue Regular | 16 px | auto | — | [H][A] |
| `header-3XS-alt-under` | Bebas Neue Regular | 16 px | auto | souligné | [H][A] |
| `header-3XS+-alt` | Bebas Neue Regular | 18 px | auto | — | [H][A] |
| `header-3XS+-alt-under` | Bebas Neue Regular | 18 px | auto | souligné | [H][A] |
| `header-XS-alt` | Bebas Neue Regular | 24 px | 150 % | — | [H][A] |
| `header-M-alt` | Bebas Neue Regular | 42 px | 150 % | — | [H][A] |
| `header-M-alt-thin` | Bebas Neue Regular | 42 px | 80 % | — | [A] |
| `header-3XS` | Archivo Black | 16 px | 150 % | — | [H][A] |
| `header-2XS` | Archivo Black | 20 px | 150 % | — | [H][A] |
| `header-XS` | Archivo Black | 24 px | 150 % | — | [H][A] |
| `header-S` | Archivo Black | 32 px | 150 % | — | [H][A] |
| `header-2XS-light` | Archivo SemiBold | 20 px | 150 % | — | [A] |
| `paragraph-XS-heavy` | Newsreader Medium | 16 px | 175 % | — | [H][A] |

### SCSS (même écriture que `_fonts.scss`)

```scss
// Classes sans préfixe « desktop- » : les styles Figma sont « desktop+mobile/… » (identiques sur les deux formats).

.header-4xs-alt {
	font-family: var(--font-bebas);
	font-size: 0.875rem;
}

.header-3xs-alt, .header-3xs-alt-under {
	font-family: var(--font-bebas);
	font-size: 1rem;
}

.header-3xs-plus-alt, .header-3xs-plus-alt-under {
	font-family: var(--font-bebas);
	font-size: 1.125rem;
}

.header-xs-alt {
	font-family: var(--font-bebas);
	font-size: 1.5rem;
}

.header-m-alt, .header-m-alt-thin {
	font-family: var(--font-bebas);
	font-size: 2.625rem;
}

.header-3xs {
	font-family: var(--font-archivo-black);
	font-size: 1rem;
}

.header-2xs {
	font-family: var(--font-archivo-black);
	font-size: 1.25rem;
}

.header-xs {
	font-family: var(--font-archivo-black);
	font-size: 1.5rem;
}

.header-s {
	font-family: var(--font-archivo-black);
	font-size: 2rem;
}

.header-4xs-it-light {
	font-family: var(--font-archivo-semibold-italic);
	font-size: 0.875rem;
	font-style: italic;
}

.header-2xs-light {
	font-family: var(--font-archivo-semibold);
	font-size: 1.25rem;
}

.paragraph-xs-heavy {
	font-family: var(--font-newsreader-medium);
	font-size: 1rem;
}

.header-4xs-alt, .header-3xs-alt, .header-3xs-alt-under, .header-3xs-plus-alt, .header-3xs-plus-alt-under {
	line-height: normal;
}

.header-3xs-alt-under, .header-3xs-plus-alt-under {
	text-decoration: underline;
}

.header-4xs-it-light, .header-xs-alt, .header-m-alt, .header-3xs, .header-2xs, .header-xs, .header-s, .header-2xs-light {
	line-height: 1.5;
}

.header-m-alt-thin {
	line-height: 0.8;
}

.paragraph-xs-heavy {
	line-height: 1.75;
}

.header-4xs-alt, .header-3xs-alt, .header-3xs-alt-under, .header-3xs-plus-alt, .header-3xs-plus-alt-under,
.header-xs-alt, .header-m-alt, .header-m-alt-thin, .header-3xs, .header-2xs, .header-xs, .header-s,
.header-2xs-light, .header-4xs-it-light, .paragraph-xs-heavy {
	letter-spacing: 3%;
}
```

### Textes sans style Figma (valeurs en dur, à ne pas reprendre tels quels)

À rattacher à un style dans Figma avant de les coder :

| Valeur | Occurrences indicatives |
|---|---|
| Archivo Bold 14 px | 41 [H][A] |
| Newsreader Regular 16 px | 5 [H] |
| Bebas Neue Regular 42 px | 2 [H] |
| Bebas Neue Regular 32 px | 4 [H][A] |
| SF Pro Medium 17 px | 5 [H][A] (probablement barre d'état d'une maquette mobile) |

Relevé par segment de texte. Pour page-article, le décompte a été fait avec les trois cadres (le cadre homonyme de 578 px inclus) : les chiffres sont donc indicatifs.

---

## 4. Variables (toutes de type nombre ; espacements)

Ce sont les seules variables utilisées dans les 4 interfaces. Elles sont toutes liées à des **padding**, **gap** (`itemSpacing`, `counterAxisSpacing`) ou **épaisseur de contour**. Aucune variable de couleur ni de texte.

### 4.1 Collection `neu360/spacing-primitives` (mode unique `valeur`)

| Variable Figma | Valeur | Syntaxe code Figma | Usage |
|---|---|---|---|
| `space/4` | 4 | `var(--space-4)` | [H][A] |
| `space/8` | 8 | `var(--space-8)` | [H][A] |
| `space/16` | 16 | `var(--space-16)` | [H][A] |
| `space/24` | 24 | `var(--space-24)` | [H][A] |
| `space/32` | 32 | `var(--space-32)` | [H][A] |
| `space/48` | 48 | `var(--space-48)` | [H][A] |
| `space/64` | 64 | `var(--space-64)` | [H][A] |
| `space/128` | 128 | `var(--space-128)` | [H][A] |

### 4.2 Collection `neu360/spacing` (modes `desktop-1200` et `mobile-578`)

Les écrans 360 px et 578 px utilisent `mobile-578`. Seules les variables utilisées sont listées.

| Variable Figma | `desktop-1200` | `mobile-578` | Syntaxe code Figma | Usage |
|---|---|---|---|---|
| `section/margin-inline` | `space/64` (64) | `space/16` (16) | `var(--section-margin-inline)` | [H][A] |
| `section/padding-top` | `space/64` (64) | `space/32` (32) | `var(--section-padding-top)` | [H][A] |
| `section/padding-bottom` | `space/128` (128) | `space/64` (64) | `var(--section-padding-bottom)` | [H][A] |
| `section/gap` | `space/32` (32) | `space/32` (32) | `var(--section-gap)` | [H][A] |
| `gap/tags` | `space/4` (4) | `space/4` (4) | `var(--gap-tags)` | [H][A] |

Non utilisées ici : les 5 autres variables de la collection (padding composants S et M, gaps par défaut, blocs, cartes).

### 4.3 Variables d'une bibliothèque externe (restes du template Figma, hors DS)

| Variable | Collection | Valeur | Syntaxe code Figma | Usage |
|---|---|---|---|---|
| `border-width` | `Responsive` (Desktop, Mobile, Tablet) | 1 dans les trois modes | `var(--sds-responsive-border-width)` | [H][A] épaisseur des contours (4 côtés) |
| `Space/400` | `Size` | 16 | `var(--sds-size-space-400)` | [H][A] un seul gap |
| `Space/800` | `Size` | 32 | `var(--sds-size-space-800)` | [H] mobile uniquement, padding de 4 calques |

Ces trois variables viennent d'une bibliothèque externe, pas des collections `neu360/…`. `Space/400` et `Space/800` valent exactement `space/16` et `space/32` : à remplacer dans Figma. Le `border-width` est rendu ci-dessous sous un nom du projet.

### SCSS (même écriture que `_padding.scss`)

```scss
:root {
    --space-4: 0.25rem;                                 //SPACING primitives                    [H][A]
    --space-8: 0.5rem;
    --space-16: 1rem;
    --space-24: 1.5rem;
    --space-32: 2rem;
    --space-48: 3rem;
    --space-64: 4rem;
    --space-128: 8rem;

    --border-width: 1px;                                //BORDER (Figma : Responsive/border-width, 1 px sur tous les formats)

                                                        //SPACING semantic -> mode mobile-578 (défaut)
    --section-margin-inline: var(--space-16);
    --section-padding-top: var(--space-32);
    --section-padding-bottom: var(--space-64);
    --section-gap: var(--space-32);
    --gap-tags: var(--space-4);
}

@media (min-width: 1200px) {                            //SPACING semantic -> mode desktop-1200
    :root {
        --section-margin-inline: var(--space-64);
        --section-padding-top: var(--space-64);
        --section-padding-bottom: var(--space-128);
    }
}
```

> Choix à confirmer : valeurs en `rem` (comme `_padding.scss`, base 16 px) ; mobile par défaut, bascule desktop à 1200 px. Les mêmes variables sont séparables en `_padding.scss` (padding) et `_margin.scss` (`--section-margin-inline`) si tu préfères.

---

## 5. Bordures (strokes) et ombres (drop-shadows) des composants

**Composants analysés** (page `DESIGN/ALL:smaller-components (general)`) : `logo-primary` (desktop, mobile), `button-main` (desktop, mobile), `card-article-base`, `card-article-mini`, `card-article-media` (6 variantes), section `cards`.

**Constat** : dans Figma, les épaisseurs de contour et les décalages d'ombre sont des **valeurs en dur** (aucune variable, aucun style d'effet). Seuls les **padding et gap** de ces composants sont liés à des variables (`space/…`). Les noms `--stroke-*` et `--shadow-*` ci-dessous sont donc **proposés** [NEW].

Partout : contour `#000000` (style `neu360/brand/secondary-B-000`, alignement **intérieur**), ombre `#000000` à 100 %, **flou 0, étalement 0**. Seuls changent l'épaisseur du contour et le décalage de l'ombre. Dans toutes les ombres, `y` = 0,75 × `x`.

### 5.1 Valeurs distinctes

| Jeton proposé | Valeur | Origine Figma |
|---|---|---|
| `--stroke-2` | 2 px | boutons, logo mobile, petits éléments des cartes |
| `--stroke-3` | 3 px | logo desktop, `card-article-mini` |
| `--stroke-4` | 4 px | `card-article-base`, `card-article-media` |
| `--shadow-S` | x 2 / y 1,5 | `button-main/mobile` |
| `--shadow-M` | x 4 / y 3 | `button-main/desktop`, `logo-primary/mobile` |
| `--shadow-L` | x 8 / y 6 | `logo-primary/desktop`, toutes les `card-article-…` |

(Les noms S, M et L reprennent ceux des styles d'ombre `neu360/shadow/…` créés dans le fichier `DS-MAIN → style tiles`.)

### 5.2 Desktop et mobile : composants avec deux variantes

| Composant | Variante | Taille | Contour | Ombre (x / y) | Padding (haut·droite·bas·gauche) | Gap | Variables liées |
|---|---|---|---|---|---|---|---|
| `logo-primary` | **desktop** | 160 × 80 | **3 px** | **8 / 6** | 8·16·8·16 | 0 | `space/8` (haut, bas), `space/16` (côtés) |
| `logo-primary` | **mobile** | 106,67 × 53,33 (⅔ du desktop) | **2 px** | **4 / 3** | 6·12·6·12 | 0 | **aucune** (6 et 12 hors échelle, en dur) |
| `button-main` | **desktop** | 91 × 48 (largeur selon texte) | 2 px | **4 / 3** | 8·16·8·16 | 8 | `space/8` (haut, bas, gap), `space/16` (côtés) |
| `button-main` | **mobile** | 48 × 48 (icône seule) | 2 px | **2 / 1,5** | 8·8·8·8 | 8 | `space/8` (padding et gap) |

À retenir : le contour du bouton ne change pas entre desktop et mobile (2 px), seule l'ombre est divisée par 2. Pour le logo, le contour et l'ombre diminuent tous deux et le padding sort de l'échelle.

### 5.3 Cartes `card-article-…` : pas de variante desktop / mobile

Les cartes n'ont **pas** de variante desktop ou mobile. Contour et ombre sont les **mêmes** sur toutes les interfaces ; seules changent la largeur de l'instance et, pour `card-article-media`, la variante (`>278px` ou `<278px`).

| Composant | Variante | Taille du composant | Contour | Ombre (x / y) | Padding | Gap | Variables liées | Image (`img-color-filter+stroke`) |
|---|---|---|---|---|---|---|---|---|
| `card-article-base` | — | 1000 × 367 | **4 px** | 8 / 6 | 16 | 16 | `space/16` (padding, gap) | contour 4 px |
| `card-article-mini` | — | 288 × 557,67 | **3 px** | 8 / 6 | 16 | **24** | `space/16` (padding), `space/24` (gap) | contour 2 px |
| `card-article-media` | `>278px:pod / vid / img` | 278 × 549 | **4 px** | 8 / 6 | 16 | **24** | `space/16` (padding), `space/24` (gap) | 246 × 246, contour 2 px |
| `card-article-media` | `<278px:pod / vid / img` | 245 × 496 | **4 px** | 8 / 6 | 16 | **24** | `space/16` (padding), `space/24` (gap) | 213 × 213, contour 2 px |

Les trois formats `pod`, `vid` et `img` ont exactement les mêmes valeurs.

**Éléments intégrés aux cartes** (instances de `button-date`, `button-tag`, `btn-article-cta`, `btn-sec-article-icon-only`) :
- contour 2 px, ombre 4 / 3 **masquée** dans toutes les cartes (l'ombre existe sur le composant mais n'est pas affichée) ;
- padding 8 sur les boutons (`space/8`), padding 0 haut et bas et 8 sur les côtés pour `button-tag` et `button-date` (`space/8`), gap 8 (`space/8`) ;
- `media-indicator` (variantes media) : 48 × 48, contour 2 px, aucune ombre ;
- hauteur des boutons `btn-article-cta` et `btn-sec-article-icon-only` : 40 px pour `>278px`, 36 px pour `<278px`.

### 5.4 Usage par interface (instances réelles)

| Interface | `logo-primary` | `button-main` | Cartes |
|---|---|---|---|
| `homepage:1200px` | desktop (3 px, 8 / 6) | 6 × desktop (2 px, 4 / 3) | base (largeur 944), mini × 4 (288), media `<278` × 2 (245), media `>278:pod` × 1 (largeur 352) ; tous 8 / 6 |
| `homepage:mobile-360px` | mobile (2 px, 4 / 3) | 5 × mobile (2 px, **2 / 1,5**) **+ 1 × desktop** (largeur 108) | base (largeur 328), mini × 2 (288), media `<278` × 3 (245), media `>278:vid` × 1 (278) ; tous 8 / 6 |
| `page-article:desktop:1200px` | desktop (3 px, 8 / 6) | 5 × desktop (2 px, 4 / 3) | media `>278:pod` × 1 (largeur 265) ; 8 / 6 |
| `page-article:mobile:360px` | mobile (2 px, 4 / 3) | 5 × mobile (2 px, **2 / 1,5**) **+ 1 × desktop** (largeur 108) | aucune |

À vérifier dans Figma : un `button-main` en variante **desktop** (largeur 108) apparaît sur les deux interfaces mobiles ; il garde l'ombre 4 / 3 alors que les autres boutons mobiles ont 2 / 1,5.

### 5.5 Valeurs d'espacement non liées à une variable (dans ces composants)

- `logo-primary/mobile` : padding 6 (haut, bas) et 12 (côtés) en dur.
- `card-article-mini` : une instance `btn-sec-article-icon-only` (40 × 38) a un padding de 8 sans variable.

### 5.6 SCSS (même écriture que `_padding.scss` ; mobile par défaut, bascule desktop à 1200 px)

Contour : `border` avec `box-sizing: border-box` (équivalent du contour « intérieur » de Figma). Ombre : `box-shadow` sans flou.

```scss
:root {
    --stroke-2: 2px;                                                    //STROKES                      [NEW]
    --stroke-3: 3px;
    --stroke-4: 4px;

    --shadow-S: 2px 1.5px 0 0 var(--c-brand-sec-B-000);                 //DROP-SHADOWS (x y flou étalement couleur)   [NEW]
    --shadow-M: 4px 3px 0 0 var(--c-brand-sec-B-000);
    --shadow-L: 8px 6px 0 0 var(--c-brand-sec-B-000);

                                                                        //LOGO-PRIMARY -> mobile (défaut)
    --logo-stroke: var(--stroke-2);
    --logo-shadow: var(--shadow-M);
    --logo-pad-block: 0.375rem;                                         //6 px  [!!!] hors échelle, non lié dans Figma
    --logo-pad-inline: 0.75rem;                                         //12 px [!!!] hors échelle, non lié dans Figma

                                                                        //BUTTON-MAIN -> mobile (défaut, icône seule 48x48)
    --btn-main-stroke: var(--stroke-2);
    --btn-main-shadow: var(--shadow-S);
    --btn-main-pad-block: var(--space-8);
    --btn-main-pad-inline: var(--space-8);
    --btn-main-gap: var(--space-8);

                                                                        //CARDS -> identiques desktop et mobile
    --card-base-stroke: var(--stroke-4);
    --card-base-shadow: var(--shadow-L);
    --card-base-pad: var(--space-16);
    --card-base-gap: var(--space-16);

    --card-mini-stroke: var(--stroke-3);
    --card-mini-shadow: var(--shadow-L);
    --card-mini-pad: var(--space-16);
    --card-mini-gap: var(--space-24);

    --card-media-stroke: var(--stroke-4);                               //>278px et <278px
    --card-media-shadow: var(--shadow-L);
    --card-media-pad: var(--space-16);
    --card-media-gap: var(--space-24);

    --card-img-stroke: var(--stroke-2);                                 //img-color-filter+stroke (media et mini)
    --card-base-img-stroke: var(--stroke-4);                            //img-color-filter+stroke (base)

    --card-btn-stroke: var(--stroke-2);                                 //boutons intégrés (ombre masquée dans les cartes)
}

@media (min-width: 1200px) {                                            //LOGO-PRIMARY et BUTTON-MAIN -> desktop
    :root {
        --logo-stroke: var(--stroke-3);
        --logo-shadow: var(--shadow-L);
        --logo-pad-block: var(--space-8);
        --logo-pad-inline: var(--space-16);

        --btn-main-shadow: var(--shadow-M);
        --btn-main-pad-inline: var(--space-16);
    }
}
```

> Les variables `--pad-card` et `--pad-button-tag-date` de `_padding.scss` (0,5 rem et 0,25 rem) ne correspondent pas aux valeurs relevées dans Figma (padding des cartes 16 px, de `button-tag` et `button-date` 8 px sur les côtés).

---

## 6. Points d'attention

- **Archivo Black, Archivo SemiBold, Newsreader Medium** ne sont pas dans `src/assets/fonts/` (seuls `archivo-regular`, `archivo-italic`, `bebas-regular`, `newsreader-regular`, `newsreader-italic` y sont).
- Les anciens styles `desktop-h1` à `desktop-chapo` de `_fonts.scss` ne sont **pas** utilisés dans ces 4 interfaces : le fichier Figma emploie désormais la nomenclature `desktop+mobile/header-…`.
- Les valeurs d'espacement hors échelle (6, 10, 12, 15, 80) restent en dur dans Figma et sont donc absentes ici.
- Les textures de fond (noise, constellation, Rectangle 1) ne sont pas considérées.
