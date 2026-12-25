import type { Produit } from "../types";
import CarteProduit from "./CarteProduit";

type CatalogueProps = {
  produits: Produit[];
};

function Catalogue({ produits }: CatalogueProps) {
  return (
    <div className="grille" aria-live="polite">
      {produits.map((produit) => (
        <CarteProduit key={produit.id} produit={produit} />
      ))}
    </div>
  );
}

export default Catalogue;