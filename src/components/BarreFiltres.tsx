type BarreFiltresProps = {
  recherche: string;
  categorie: string;
  onRechercheChange: (valeur: string) => void;
  onCategorieChange: (valeur: string) => void;
};

function BarreFiltres({
  recherche,
  categorie,
  onRechercheChange,
  onCategorieChange,
}: BarreFiltresProps) {
  return (
    <div className="filtres">
      <input
        type="search"
        aria-label="Rechercher un produit"
        placeholder="Rechercher un produit"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
      />

      <select
        aria-label="Filtrer par catégorie"
        value={categorie}
        onChange={(e) => onCategorieChange(e.target.value)}
      >
        <option value="toutes">Toutes les catégories</option>
        <option value="vetements">Vêtements</option>
        <option value="chaussures">Chaussures</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
      </select>
    </div>
  );
}

export default BarreFiltres;