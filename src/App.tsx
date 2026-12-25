import Entete from "./components/Entete";
import Catalogue from "./components/Catalogue";
import { catalogue } from "./catalogue";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />

      <main className="page">
        <section className="catalogue-section">
          <Catalogue produits={catalogue} />
        </section>
      </main>
    </>
  );
}

export default App;