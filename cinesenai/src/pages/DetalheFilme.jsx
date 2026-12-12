import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './DetalheFilme.css';
import { useToast } from '../context/ToastContext';

// 📋 copie aqui o GENERO_LABELS do Home.jsx
const GENERO_LABELS = {
  ACAO: "Ação",
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
};


export const DetalheFilme = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filme, setFilme] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const carregarDados = async () => {
    setLoading(true);
    try {
      setFilme(await api.filmes.buscarPorId(id));
    } catch {
      showToast('Filme não encontrado.', 'error');
      navigate('/');
      return;
    }
    setLoading(false);
  };

  useEffect(() => {
    carregarDados();
  }, [id]);

  if (loading) return <div className="container detalhe-loading"><p>Carregando...</p></div>;
  if (!filme) return null;

  return (
        <div className="container detalhe-container">
      <Link to="/" className="detalhe-back">← Voltar ao catálogo</Link>

      <div className="glass detalhe-card">
        <div className="detalhe-poster">
          {filme.urlPoster ? (
            <img src={filme.urlPoster} alt={`Pôster: ${filme.titulo}`} />
          ) : (
            <div className="detalhe-poster-fallback">
              <span className="detalhe-poster-emoji">🎬</span>
              <span className="detalhe-poster-filmtitle">{filme.titulo}</span>
            </div>
          )}
        </div>

        <div className="detalhe-info">
          <div>
            <span className="badge badge-primary detalhe-genre-badge">
              {GENERO_LABELS[filme.genero] || filme.genero}
            </span>
            <h1 className="detalhe-title">{filme.titulo}</h1>
            <p className="detalhe-duration">⏱ {filme.duracaoMinutos} minutos</p>
          </div>

          <p className="detalhe-description">{filme.descricao || 'Sem descrição disponível.'}</p>

          <Link to={`/sessoes?filmeId=${filme.id}`} className="btn btn-primary">
            Ver Sessões e Comprar Ingresso
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DetalheFilme;