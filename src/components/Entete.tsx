type EnteteProps = {
  nombreArticles: number;
};

function Entete({ nombreArticles }: EnteteProps) {
  return (
    <header className="entete">
      <h1>Mini-boutique</h1>

      <p>
        Panier : <span className="compteur">{nombreArticles}</span> articles
      </p>
    </header>
  );
}

export default Entete;