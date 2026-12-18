MODIFICATIONS EFFECTUÉES LORS DE L'IMPLÉMENTATION FD FACE À ÉTAT DE LA MAQUETTE UID:
- header/ titre "rubriques" ≠ italique -> seul élément en Archivo + Italique => incohérence

- styles:names/   les noms des styles ont été adaptés afin d'être moins confus, pour prioriser l'usage de variables primitives tant qu'elles sont nécessaires

- btn-prim/   min-width adaptée (de 56px à 60px) car Figma = possible de ne pas considérer épaisseur stroke pour largeur tot. du comp. et @mixin en SCSS amène des bugs + un surplus de complexité tous deux évitables en adaptant simplement valeur max-width.

- section+footer/ margin-top passé de 32px à 48px pour laisser respirer davantage vue d'ensemble des interfaces
=> --section-padding-top passés (mobile+desktop) de 32px et 64px à 16px et 32px pour compenser légèrement creu créé par margin-top(section) plus conséquent.

- cartes d'articles/ première partie du txt du CTA (action) retirée pour aérer le composant, plus aussi nécessaire car présence d'icônes explicites.

- header+footer/ format mobile => border-bottom passé de 2px à 3px pour contraster davantage les contours du logo et des boutons (header) ainsi que pour marquer davantage fin/début de ces composants majeurs.

- page-article/ changement d'opacité d'infos-sup (de 0% à 100%) activé par hover plutôt qu'au clic (Figma) => faciliter l'apparition accidentelle de ce composant car risque de jamais cliquer dessus pour user si lecture simple de l'article