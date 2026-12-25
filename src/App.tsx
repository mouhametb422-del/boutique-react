import Entete from "./components/Entete";
import CarteProduit from "./components/CarteProduit";
import { catalogue } from "./catalogue";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />

      <main className="page">
        <section className="catalogue-section">
          <div className="grille">
            {catalogue.map((produit) => (
              <CarteProduit key={produit.id} produit={produit} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;