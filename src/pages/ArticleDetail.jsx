import React, { useState, useEffect } from "react";
// TODO Volet 1 & 2 - Etape 4A : Importer { useParams, useNavigate, Link } depuis 'react-router-dom' et api depuis '../services/api'
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function ArticleDetail() {
  // TODO 1 : Extraire { id } avec useParams()
  const { id } = useParams(); // 1. Lit le segment :id dans l’URL (/articles/2 -> "2")
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  // TODO 2 : Charger l'article avec api.get('/articles/' + id) dans useEffect
  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`); // 2. Requete GET ciblee
        setArticle(res.data);
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  const handleDelete = async () => {
    await api.delete(`/articles/${id}`);
    navigate("/articles");
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) {
    return (
      <div
        style={{
          background: "#fef2f2",
          padding: "20px",
          borderRadius: "8px",
          color: "#b91c1c",
        }}
      >
        <p>Article introuvable.</p>
      </div>
    );
  }

  return (
    <article
      style={{ background: "white", padding: "24px", borderRadius: "12px" }}
    >
      <span className="badge">{article.categorie} </span>
      <h1>{article.titre} </h1>
      <p>{article.contenu} </p>
      <div style={{ display: "flex", gap: "12px", alignItems: "center", marginTop: "20px" }}>
        <Link to="/articles">&larr; Retour a la liste</Link>
        <button
          onClick={handleDelete}
          style={{
            backgroundColor: "#dc2626",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
