## Comparaison avec l’atelier 1

### Affichage

Dans l’atelier 1, il fallait appeler les fonctions
afficherPanier() et afficherCatalogue() après certaines actions.
Dans React, la modification de l’état déclenche un nouveau rendu. 
Dans l’atelier 1, afficherPanier() était appelé directement
trois fois et afficherCatalogue() une fois au démarrage.
Les filtres utilisaient aussi afficherCatalogue() comme gestionnaire.
Dans React, aucun appel manuel à ces fonctions d’affichage
n’est nécessaire.

### Fichiers identiques

Les fichiers types.ts, catalogue.ts, outils.ts et panier.ts
sont communs aux deux ateliers. Ils sont indépendants du DOM.

### Avantage de React

Les composants permettent de séparer le catalogue,
le panier et les filtres.

### Difficulté

Il faut comprendre comment transmettre les données et les
fonctions entre les composants avec les props.