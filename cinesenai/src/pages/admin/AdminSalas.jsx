import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import './admin.css';

export const AdminSalas = () => {
  const [salas, setSalas] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [nome, setNome] = useState('');
  const [fileiras, setFileiras] = useState(5);
  const [porFileira, setPorFileira] = useState(8);
  const { showToast } = useToast();
  const carregarSalas = useCallback(async () => {
    try { setSalas(await api.salas.listar()); }
    catch { showToast('Erro ao carregar as salas.', 'error'); }
  }, [showToast]);
  useEffect(() => { carregarSalas(); }, [carregarSalas]);
  const abrirNova = () => { setNome(''); setFileiras(5); setPorFileira(8); setMostrarModal(true); };
  const salvar = async (e) => {
    e.preventDefault();
    try {
      await api.salas.criar({ nome: nome.trim(), fileiras: Number(fileiras), assentosPorFileira: Number(porFileira), totalAssentos: Number(fileiras) * Number(porFileira) });
      setMostrarModal(false); showToast('Sala criada.'); await carregarSalas();
    } catch (err) { showToast(err.message, 'error'); }
  };
  const excluir = async (sala) => {
    if (!window.confirm(`Excluir "${sala.nome}"?`)) return;
    try { await api.salas.deletar(sala.id); showToast('Sala excluída.'); await carregarSalas(); }
    catch (err) { showToast(err.message, 'error'); }
  };
  const capacidade = Number(fileiras) * Number(porFileira);
  return (
    <div className="container">
      <div className="page-header"><h2 className="page-title">Gerenciar Salas</h2><button onClick={abrirNova} className="btn btn-primary">Criar Sala</button></div>
      <div className="glass admin-table-card"><div className="table-responsive"><table className="custom-table">
        <thead><tr><th>Nome</th><th>Capacidade</th><th className="table-cell-right">Ações</th></tr></thead>
        <tbody>{salas.map((sala) => <tr key={sala.id}><td className="table-cell-bold">{sala.nome}</td><td><span className="badge badge-success">{sala.totalAssentos} assentos</span></td><td className="table-cell-right"><button onClick={() => excluir(sala)} className="btn btn-danger admin-btn-sm">Excluir</button></td></tr>)}</tbody>
      </table></div></div>
      {mostrarModal && <div className="modal-overlay"><div className="modal-content glass" role="dialog" aria-modal="true">
        <div className="modal-header"><h3 className="modal-title">Nova Sala</h3><button type="button" onClick={() => setMostrarModal(false)} className="modal-close" aria-label="Fechar">&times;</button></div>
        <form onSubmit={salvar}>
          <div className="form-group"><label htmlFor="nome">Nome da sala</label><input id="nome" type="text" className="form-control" required value={nome} onChange={(e) => setNome(e.target.value)} /></div>
          <div className="form-2col"><div className="form-group"><label htmlFor="fileiras">Fileiras (máximo 26)</label><input id="fileiras" type="number" min="1" max="26" className="form-control" required value={fileiras} onChange={(e) => setFileiras(e.target.value)} /></div>
            <div className="form-group"><label htmlFor="porFileira">Poltronas por fileira</label><input id="porFileira" type="number" min="1" className="form-control" required value={porFileira} onChange={(e) => setPorFileira(e.target.value)} /></div></div>
          <div className="capacity-preview"><span className="capacity-label">Capacidade calculada:</span><span className="capacity-value">{capacidade} assentos</span></div>
          <div className="modal-actions"><button type="button" onClick={() => setMostrarModal(false)} className="btn btn-secondary">Cancelar</button><button type="submit" className="btn btn-primary">Salvar</button></div>
        </form>
      </div></div>}
    </div>
  );
};
export default AdminSalas;
