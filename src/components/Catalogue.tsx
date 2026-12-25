import type { Produit } from "../types";
import CarteProduit from "./CarteProduit";

type CatalogueProps = {
  produits: Produit[];
  onAjouter: (produit: Produit) => void;
};

function Catalogue({ produits, onAjouter }: CatalogueProps) {
  return (
    <div className="grille" aria-live="polite">
      {produits.map((produit) => (
        <CarteProduit
          key={produit.id}
          produit={produit}
          onAjouter={onAjouter}
        />
      ))}
    </div>
  );
}

export default Catalogue;