usage de l'IA: 
Pour ce projet, j'ai principalement utilisé Claude pour lire et commenter des sections de mon code (surtout en CSS) afin de délimiter automatiquement une certaine structure et pour m'aider à me repérer plus aisément dans mes fichiers (pour identifier les ensembles de lignes qui correspondent à certains sous-composants par exemple). Il m'a également permis d'implémenter automatiquement l'effet de halftone construit sur du CSS.

header/ titre "rubriques" ≠ italique -> seul élément en Archivo + Italique => incohérence

styles:names/   les noms des styles ont été adaptés afin d'être moins confus, pour prioriser l'usage de variables primitives tant qu'elles sont nécessaires

btn-prim/   min-width adaptée (de 56px à 60px) car Figma = possible de ne pas considérer épaisseur stroke pour largeur tot. du comp. et @mixin en SCSS amène des bugs + un surplus de complexité tous deux évitables en adaptant simplement valeur max-width.