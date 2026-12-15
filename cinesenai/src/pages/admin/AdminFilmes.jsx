import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { LISTA_GENEROS, nomeGenero } from '../../utils/generos';
import { useToast } from '../../context/ToastContext';
import './admin.css';

export const AdminFilmes = () => {
  const [filmes, setFilmes] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [genero, setGenero] = useState('ACAO');
  const [duracao, setDuracao] = useState('');
  const [arquivo, setArquivo] = useState(null);
  const { showToast } = useToast();

  const carregarFilmes = useCallback(async () => {
    try { setFilmes(await api.filmes.listar()); }
    catch { showToast('Erro ao carregar os filmes.', 'error'); }
  }, [showToast]);
  useEffect(() => { carregarFilmes(); }, [carregarFilmes]);

  const abrirNovo = () => {
    setEditando(null); setTitulo(''); setDescricao(''); setGenero('ACAO'); setDuracao(''); setArquivo(null); setMostrarModal(true);
  };
  const abrirEdicao = (filme) => {
    setEditando(filme); setTitulo(filme.titulo); setDescricao(filme.descricao || ''); setGenero(filme.genero); setDuracao(filme.duracaoMinutos); setArquivo(null); setMostrarModal(true);
  };
  const salvar = async (e) => {
    e.preventDefault();
    const dados = { titulo: titulo.trim(), descricao: descricao.trim(), genero, duracaoMinutos: Number(duracao) };
    try {
      const filme = editando ? await api.filmes.atualizar(editando.id, dados) : await api.filmes.criar(dados);
      if (arquivo) await api.filmes.uploadImagem(filme.id, arquivo);
      setMostrarModal(false);
      showToast(editando ? 'Filme atualizado.' : 'Filme criado.');
      await carregarFilmes();
    } catch (err) { showToast(err.message, 'error'); }
  };
  const excluir = async (filme) => {
    if (!window.confirm(`Excluir "${filme.titulo}"?`)) return;
    try { await api.filmes.deletar(filme.id); showToast('Filme excluído.'); await carregarFilmes(); }
    catch (err) { showToast(err.message, 'error'); }
  };

  return (
    <div className="container">
      <div className="page-header"><h2 className="page-title">Gerenciar Filmes</h2><button onClick={abrirNovo} className="btn btn-primary">Adicionar Filme</button></div>
      <div className="glass admin-table-card"><div className="table-responsive"><table className="custom-table">
        <thead><tr><th>Pôster</th><th>Título</th><th>Gênero</th><th>Duração</th><th className="table-cell-right">Ações</th></tr></thead>
        <tbody>{filmes.map((filme) => <tr key={filme.id}>
          <td><div className="admin-film-thumb">{filme.urlPoster && <img src={filme.urlPoster} alt={`Pôster de ${filme.titulo}`} />}</div></td>
          <td className="table-cell-bold">{filme.titulo}</td><td><span className="badge badge-primary">{nomeGenero(filme.genero)}</span></td><td>{filme.duracaoMinutos} min</td>
          <td className="table-cell-right"><div className="table-actions"><button onClick={() => abrirEdicao(filme)} className="btn btn-secondary admin-btn-sm">Editar</button><button onClick={() => excluir(filme)} className="btn btn-danger admin-btn-sm">Excluir</button></div></td>
        </tr>)}</tbody>
      </table></div></div>
      {mostrarModal && <div className="modal-overlay" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setMostrarModal(false); }}>
        <div className="modal-content glass" role="dialog" aria-modal="true" aria-labelledby="modal-filme-titulo">
          <div className="modal-header"><h3 id="modal-filme-titulo" className="modal-title">{editando ? 'Editar Filme' : 'Novo Filme'}</h3><button type="button" onClick={() => setMostrarModal(false)} className="modal-close" aria-label="Fechar">&times;</button></div>
          <form onSubmit={salvar}>
            <div className="form-group"><label htmlFor="titulo">Título</label><input id="titulo" type="text" className="form-control" required value={titulo} onChange={(e) => setTitulo(e.target.value)} /></div>
            <div className="form-group"><label htmlFor="genero">Gênero</label><select id="genero" className="form-control" value={genero} onChange={(e) => setGenero(e.target.value)}>{LISTA_GENEROS.map((g) => <option key={g.valor} value={g.valor}>{g.nome}</option>)}</select></div>
            <div className="form-group"><label htmlFor="duracao">Duração (minutos)</label><input id="duracao" type="number" min="1" className="form-control" required value={duracao} onChange={(e) => setDuracao(e.target.value)} /></div>
            <div className="form-group"><label htmlFor="descricao">Descrição</label><textarea id="descricao" className="form-control" value={descricao} onChange={(e) => setDescricao(e.target.value)} /></div>
            <div className="form-group"><label htmlFor="poster">Pôster</label><input id="poster" type="file" className="form-control" accept="image/*" onChange={(e) => setArquivo(e.target.files?.[0] || null)} /></div>
            <div className="modal-actions"><button type="button" onClick={() => setMostrarModal(false)} className="btn btn-secondary">Cancelar</button><button type="submit" className="btn btn-primary">Salvar</button></div>
          </form>
        </div>
      </div>}
    </div>
  );
};
export default AdminFilmes;
