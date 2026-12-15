import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { formatarHora, formatarPreco } from '../../utils/formatar';
import { useToast } from '../../context/ToastContext';
import './admin.css';

const hojeFormatado = () => {
  const hoje = new Date();
  return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;
};
const somarMinutos = (inicio, minutos) => {
  const data = new Date(`${inicio}:00Z`);
  data.setUTCMinutes(data.getUTCMinutes() + minutos);
  return data.toISOString().slice(0, 19);
};

export const AdminSessoes = () => {
  const [dia, setDia] = useState(hojeFormatado());
  const [sessoes, setSessoes] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [filmes, setFilmes] = useState([]);
  const [salas, setSalas] = useState([]);
  const [filmeId, setFilmeId] = useState('');
  const [salaId, setSalaId] = useState('');
  const [inicio, setInicio] = useState('');
  const [preco, setPreco] = useState('');
  const { showToast } = useToast();
  const carregarSessoes = useCallback(async () => {
    try { setSessoes(await api.sessoes.listarPorData(dia)); }
    catch { showToast('Erro ao carregar as sessões.', 'error'); }
  }, [dia, showToast]);
  useEffect(() => { carregarSessoes(); }, [carregarSessoes]);
  const abrirModal = async () => {
    try {
      const [listaFilmes, listaSalas] = await Promise.all([api.filmes.listar(), api.salas.listar()]);
      if (!listaFilmes.length || !listaSalas.length) { showToast('Cadastre pelo menos um filme e uma sala antes de agendar.', 'error'); return; }
      setFilmes(listaFilmes); setSalas(listaSalas); setFilmeId(String(listaFilmes[0].id)); setSalaId(String(listaSalas[0].id));
      setInicio(''); setPreco(''); setMostrarModal(true);
    } catch (err) { showToast(err.message, 'error'); }
  };
  const salvar = async (e) => {
    e.preventDefault();
    const filme = filmes.find((item) => String(item.id) === String(filmeId));
    if (!filme || !inicio || Number(preco) <= 0) return;
    try {
      await api.sessoes.criar({ filmeId: Number(filmeId), salaId: Number(salaId), inicio: `${inicio}:00`, fim: somarMinutos(inicio, filme.duracaoMinutos), preco: Number(preco) });
      setMostrarModal(false); showToast('Sessão agendada.'); await carregarSessoes();
    } catch (err) { showToast(err.message, 'error'); }
  };
  const excluir = async (sessao) => {
    if (!window.confirm(`Excluir a sessão das ${formatarHora(sessao.inicio)}?`)) return;
    try { await api.sessoes.deletar(sessao.id); showToast('Sessão excluída.'); await carregarSessoes(); }
    catch (err) { showToast(err.message, 'error'); }
  };
  return (
    <div className="container">
      <div className="page-header"><h2 className="page-title">Gerenciar Sessões</h2><div style={{ display: 'flex', gap: '0.75rem' }}><input type="date" className="form-control" value={dia} onChange={(e) => setDia(e.target.value)} /><button onClick={abrirModal} className="btn btn-primary">Agendar Sessão</button></div></div>
      {sessoes.length === 0 && <p>Nenhuma sessão neste dia.</p>}
      <div className="glass admin-table-card"><div className="table-responsive"><table className="custom-table">
        <thead><tr><th>Filme</th><th>Sala</th><th>Início</th><th>Fim</th><th>Preço</th><th className="table-cell-right">Ações</th></tr></thead>
        <tbody>{sessoes.map((sessao) => <tr key={sessao.id}><td className="table-cell-bold">{sessao.filme?.titulo}</td><td>{sessao.sala?.nome}</td><td>{formatarHora(sessao.inicio)}</td><td>{formatarHora(sessao.fim)}</td><td>{formatarPreco(sessao.preco)}</td><td className="table-cell-right"><button onClick={() => excluir(sessao)} className="btn btn-danger admin-btn-sm">Excluir</button></td></tr>)}</tbody>
      </table></div></div>
      {mostrarModal && <div className="modal-overlay"><div className="modal-content glass" role="dialog" aria-modal="true">
        <div className="modal-header"><h3 className="modal-title">Agendar Sessão</h3><button type="button" onClick={() => setMostrarModal(false)} className="modal-close" aria-label="Fechar">&times;</button></div>
        <form onSubmit={salvar}>
          <div className="form-group"><label htmlFor="filme">Filme</label><select id="filme" className="form-control" required value={filmeId} onChange={(e) => setFilmeId(e.target.value)}>{filmes.map((f) => <option key={f.id} value={f.id}>{f.titulo} ({f.duracaoMinutos} min)</option>)}</select></div>
          <div className="form-group"><label htmlFor="sala">Sala</label><select id="sala" className="form-control" required value={salaId} onChange={(e) => setSalaId(e.target.value)}>{salas.map((s) => <option key={s.id} value={s.id}>{s.nome}</option>)}</select></div>
          <div className="form-group"><label htmlFor="inicio">Início</label><input id="inicio" type="datetime-local" className="form-control" required value={inicio} onChange={(e) => setInicio(e.target.value)} /></div>
          <div className="form-group"><label htmlFor="preco">Preço do ingresso (R$)</label><input id="preco" type="number" step="0.01" min="0.01" className="form-control" required value={preco} onChange={(e) => setPreco(e.target.value)} /></div>
          <div className="modal-actions"><button type="button" onClick={() => setMostrarModal(false)} className="btn btn-secondary">Cancelar</button><button type="submit" className="btn btn-primary">Salvar</button></div>
        </form>
      </div></div>}
    </div>
  );
};
export default AdminSessoes;
