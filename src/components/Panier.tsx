import type { LignePanier } from "../types";
import { totalPanier } from "../panier";
import { formatPrix } from "../outils";

type PanierProps = {
  lignes: LignePanier[];
  onRetirer: (id: number) => void;
};

function Panier({ lignes, onRetirer }: PanierProps) {
  return (
    <aside className="panier">
      <h2>Mon panier</h2>

      {lignes.length === 0 && <p>Votre panier est vide.</p>}

      <ul id="lignes-panier">
        {lignes.map(({ produit, quantite }) => (
          <li key={produit.id}>
            <span>
              {quantite} × {produit.nom} :{" "}
              {formatPrix(produit.prix * quantite)}
            </span>

            <button
              type="button"
              onClick={() => onRetirer(produit.id)}
            >
              Retirer
            </button>
          </li>
        ))}
      </ul>

      <p className="total">
        Total : <strong>{formatPrix(totalPanier(lignes))}</strong>
      </p>
    </aside>
  );
}

export default Panier;