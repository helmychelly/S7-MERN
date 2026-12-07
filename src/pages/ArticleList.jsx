import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// TODO Volet 2 - Etape 2 : Creer manuellement le fichier src/services/api.js puis l'importer ici :
import api from "../services/api";

export default function ArticleList() {
  // TODO Volet 2 - Etape 3A : Declarer les 3 etats [articles, setArticles], [loading, setLoading], [error, setError]
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categorieActive, setCategorieActive] = useState('Tous');

  // TODO Volet 2 - Etape 3B : Appeler api.get('/articles') dans useEffect(() => { ... }, [])
  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get("/articles");
        setArticles(res.data); // Axios place le JSON recu dans res.data
      } catch (err) {
        setError("Impossible de contacter le serveur Express(port 5000).");
      } finally {
        setLoading(false); // Arrete le chargement dans tous les cas
      }
    }
    fetchArticles();
  }, []);

  // 3. Gardes d’affichage avant de parcourir articles.map ()
  if (loading) return <p>Chargement des articles depuis Express ...</p>;
  if (error) return <div style={{ color: "red" }}>Erreur : {error} </div>;

  const categories = ['Tous', 'Architecture', 'Front-End', 'Back-End'];
  const articlesFiltres =
    categorieActive === 'Tous'
      ? articles
      : articles.filter((article) => article.categorie === categorieActive);

  // 4. Affichage nominal une fois les donnees recues
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <h2>Catalogue des Articles ({articlesFiltres.length}) </h2>
        <Link to="/nouveau" className="btn-primary">
          + Nouvel Article{" "}
        </Link>
      </div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategorieActive(cat)}
            className={categorieActive === cat ? "filter-btn active" : "filter-btn"}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="card-grid">
        {articlesFiltres.map((article) => (
          <div key={article.id} className="card">
            <span className="badge">{article.categorie} </span>
            <h3>{article.titre} </h3>
            <p>{article.contenu} </p>
            {/* Lien dynamique vers la route /articles/:id */}
            <Link to={`/articles/${article.id}`}>Lire le detail &rarr; </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
