usage de l'IA: 
Pour ce projet, j'ai principalement utilisé Claude pour lire et commenter des sections de mon code (surtout en CSS) afin de délimiter automatiquement une certaine structure et pour m'aider à me repérer plus aisément dans mes fichiers (pour identifier les ensembles de lignes qui correspondent à certains sous-composants par exemple).

Dans le but de profiter autant que possible de l'attention que j'ai portée à la structuration de mes interfaces et de mes composants sur Figma (en axant cette dernière par le prisme d'une implémentation FD aussi simple que possible), j'ai également utilisé Claude Code pour nommer automatiquement et placer en vrac dans les fichiers .html de mes composants (src/components/...) les éléments suivants:
- les "aria-label", dans l'idée d'améliorer une certaine accessibilité pour un public démuni, par exemple, de la vue (?) -> je ne sais pas à quel point cette pratique et fréquente et/ou efficace (pensée: élément similaire à un "alt" dans une img mais pour du txt)
- les placeholders de mes composants qui sont remplacés par les attributs "locals" dans les fichiers html principaux
- les sous-composants qui s'inscrivent au sein de composants plus importants
- les classes correspondantes à mes composant et sous-composants.
Il m'a également servi à créer automatiquement les fichiers de styles "homonymes" de ces (sous-)composants au fur et à mesure de l'avancée de l'écriture html.

De plus, il m'a également permis d'implémenter automatiquement certains effets CSS ou certaines fonctionnalités JS tels que:
- l'effet de halftone construit sur du CSS
- les fonctionnalités liées à l'ouverture correcte de mon burger-menu non-conventionnel
- etc.


MODIFICATIONS EFFECTUÉES LORS DE L'IMPLÉMENTATION FD FACE À ÉTAT DE LA MAQUETTE UID:
- header/ titre "rubriques" ≠ italique -> seul élément en Archivo + Italique => incohérence

- styles:names/   les noms des styles ont été adaptés afin d'être moins confus, pour prioriser l'usage de variables primitives tant qu'elles sont nécessaires

- btn-prim/   min-width adaptée (de 56px à 60px) car Figma = possible de ne pas considérer épaisseur stroke pour largeur tot. du comp. et @mixin en SCSS amène des bugs + un surplus de complexité tous deux évitables en adaptant simplement valeur max-width.

- section+footer/ margin-top passé de 32px à 48px pour laisser respirer davantage vue d'ensemble des interfaces
=> --section-padding-top passés (mobile+desktop) de 32px et 64px à 16px et 32px pour compenser légèrement creu créé par margin-top(section) plus conséquent.

- cartes d'articles/ première partie du txt du CTA (action) retirée pour aérer le composant, plus aussi nécessaire car présence d'icônes explicites.

- header+footer/ format mobile => border-bottom passé de 2px à 3px pour contraster davantage les contours du logo et des boutons (header) ainsi que pour marquer davantage fin/début de ces composants majeurs.

- page-article/ changement d'opacité d'infos-sup (de 0% à 100%) activé par hover plutôt qu'au clic (Figma) => faciliter l'apparition accidentelle de ce composant car risque de jamais cliquer dessus pour user si lecture simple de l'article