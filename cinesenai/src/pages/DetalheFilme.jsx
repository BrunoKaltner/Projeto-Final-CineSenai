import { useCallback, useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { Estrelas } from '../components/Estrelas';
import './DetalheFilme.css';

const GENERO_LABELS = {
  ACAO: 'Ação', COMEDIA: 'Comédia', DRAMA: 'Drama', TERROR: 'Terror',
  ROMANCE: 'Romance', FICCAO_CIENTIFICA: 'Ficção Científica', ANIMACAO: 'Animação',
  DOCUMENTARIO: 'Documentário', SUSPENSE: 'Suspense', DORAMA: 'Dorama',
  ESPORTE: 'Esporte', CULT: 'Cult', AVENTURA: 'Aventura', MUSICAL: 'Musical',
};

export const DetalheFilme = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user } = useAuth();
  const [filme, setFilme] = useState(null);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [nota, setNota] = useState(0);
  const [comentario, setComentario] = useState('');
  const [loading, setLoading] = useState(true);

  const carregar = useCallback(async () => {
    setLoading(true);
    try {
      setFilme(await api.filmes.buscarPorId(id));
    } catch {
      showToast('Filme não encontrado.', 'error');
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [id, navigate, showToast]);

  const carregarAvaliacoes = useCallback(async () => {
    try {
      setAvaliacoes(await api.avaliacoes.listar(id));
    } catch {
      showToast('Erro ao carregar as avaliações.', 'error');
    }
  }, [id, showToast]);

  useEffect(() => {
    carregar();
    carregarAvaliacoes();
  }, [carregar, carregarAvaliacoes]);

  const enviarAvaliacao = async (e) => {
    e.preventDefault();
    if (nota === 0 || !comentario.trim()) {
      showToast('Escolha uma nota e escreva um comentário.', 'error');
      return;
    }
    try {
      await api.avaliacoes.criar(id, { nota, comentario: comentario.trim() });
      setNota(0);
      setComentario('');
      await carregarAvaliacoes();
      showToast('Avaliação enviada!');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (loading) return <div className="container detalhe-loading"><p>Carregando...</p></div>;
  if (!filme) return null;
  const media = avaliacoes.length
    ? avaliacoes.reduce((soma, avaliacao) => soma + avaliacao.nota, 0) / avaliacoes.length
    : 0;

  return (
    <div className="container detalhe-container">
      <Link to="/" className="detalhe-back">← Voltar ao catálogo</Link>
      <div className="glass detalhe-card">
        <div className="detalhe-poster">
          {filme.urlPoster ? <img src={filme.urlPoster} alt={`Pôster: ${filme.titulo}`} /> : (
            <div className="detalhe-poster-fallback"><span className="detalhe-poster-emoji">🎬</span><span className="detalhe-poster-filmtitle">{filme.titulo}</span></div>
          )}
        </div>
        <div className="detalhe-info">
          <div>
            <span className="badge badge-primary detalhe-genre-badge">{GENERO_LABELS[filme.genero] || filme.genero}</span>
            <h1 className="detalhe-title">{filme.titulo}</h1>
            <p className="detalhe-duration">⏱ {filme.duracaoMinutos} minutos</p>
          </div>
          <p className="detalhe-description">{filme.descricao || 'Sem descrição disponível.'}</p>
          {avaliacoes.length > 0 && (
            <div className="detalhe-rating-row">
              <Estrelas nota={Math.round(media)} />
              <span className="detalhe-rating-number">{media.toFixed(1)}</span>
              <span className="detalhe-rating-count">({avaliacoes.length} avaliações)</span>
            </div>
          )}
          <Link to={`/sessoes?filmeId=${filme.id}`} className="btn btn-primary">Ver Sessões e Comprar Ingresso</Link>
        </div>
      </div>
      <div className="detalhe-grid">
        <section>
          <h2 className="detalhe-section-title">Deixe sua avaliação</h2>
          {user ? (
            <form onSubmit={enviarAvaliacao} className="glass detalhe-form">
              <div><label className="detalhe-form-label">Sua nota</label><Estrelas nota={nota} aoEscolher={setNota} /></div>
              <div className="form-group">
                <label htmlFor="comentario">Seu comentário</label>
                <textarea id="comentario" className="form-control detalhe-textarea" required value={comentario} onChange={(e) => setComentario(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary detalhe-submit-btn">Enviar avaliação</button>
            </form>
          ) : (
            <div className="glass detalhe-login-prompt"><p>Faça login para avaliar este filme.</p><Link to="/login" className="btn btn-primary">Entrar</Link></div>
          )}
        </section>
        <section>
          <h2 className="detalhe-section-title">Avaliações</h2>
          {avaliacoes.length === 0 && <div className="glass detalhe-empty-state"><p>Ainda não há avaliações para este filme.</p></div>}
          <div className="detalhe-reviews-list">
            {avaliacoes.map((avaliacao) => (
              <div key={avaliacao.id} className="review-card glass">
                <div className="review-card-header"><div className="review-card-meta"><div className="review-card-name">{avaliacao.usuarioNome}</div></div><Estrelas nota={avaliacao.nota} /></div>
                <p className="review-card-comment">{avaliacao.comentario}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DetalheFilme;
