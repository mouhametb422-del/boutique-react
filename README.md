## Comparaison avec l’atelier 1

### Affichage

Dans l’atelier 1, il fallait appeler les fonctions
afficherPanier() et afficherCatalogue() après certaines actions.
Dans React, la modification de l’état déclenche un nouveau rendu.

### Fichiers identiques

Les fichiers types.ts, catalogue.ts, outils.ts et panier.ts
sont communs aux deux ateliers. Ils sont indépendants du DOM.

### Avantage de React

Les composants permettent de séparer le catalogue,
le panier et les filtres.

### Difficulté

Il faut comprendre comment transmettre les données et les
fonctions entre les composants avec les props.