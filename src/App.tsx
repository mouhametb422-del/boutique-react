import { useState } from "react";
import Entete from "./components/Entete";
import Catalogue from "./components/Catalogue";
import Panier from "./components/Panier";
import BarreFiltres from "./components/BarreFiltres";
import { catalogue } from "./catalogue";
import {
  ajouterAuPanier,
  retirerDuPanier,
  nombreArticles,
} from "./panier";
import type { LignePanier, Produit } from "./types";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(id: number): void {
    setPanier(retirerDuPanier(panier, id));
  }

  const produitsAffiches = catalogue.filter((produit) => {
    const correspondRecherche = produit.nom
      .toLowerCase()
      .includes(recherche.trim().toLowerCase());

    const correspondCategorie =
      categorie === "toutes" || produit.categorie === categorie;

    return correspondRecherche && correspondCategorie;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <BarreFiltres
            recherche={recherche}
            categorie={categorie}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
          />

          {produitsAffiches.length === 0 ? (
            <p>Aucun produit ne correspond à votre recherche.</p>
          ) : (
            <Catalogue
              produits={produitsAffiches}
              onAjouter={ajouter}
            />
          )}
        </section>

        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;