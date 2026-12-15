import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { formatarPreco } from '../../utils/formatar';
import { useToast } from '../../context/ToastContext';
import './admin.css';

export const AdminDashboard = () => {
  const [relatorio, setRelatorio] = useState(null);
  const { showToast } = useToast();
  const carregarRelatorio = useCallback(async () => {
    try { setRelatorio(await api.admin.gerarRelatorio()); }
    catch { showToast('Erro ao carregar o relatório.', 'error'); }
  }, [showToast]);
  useEffect(() => { carregarRelatorio(); }, [carregarRelatorio]);
  if (!relatorio) return <p className="container">Carregando...</p>;
  return (
    <div className="container">
      <div className="page-header"><h2 className="page-title">Painel Administrativo</h2></div>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <Link to="/admin/filmes" className="btn btn-secondary">Filmes</Link>
        <Link to="/admin/salas" className="btn btn-secondary">Salas</Link>
        <Link to="/admin/sessoes" className="btn btn-secondary">Sessões</Link>
        <Link to="/admin/reservas" className="btn btn-secondary">Reservas</Link>
        <Link to="/admin/usuarios" className="btn btn-secondary">Usuários</Link>
      </div>
      <div className="stats-grid">
        <div className="glass stat-card stat-card--primary"><span className="stat-label">Total de Reservas</span><div className="stat-value">{relatorio.totalReservas}</div></div>
        <div className="glass stat-card stat-card--success"><span className="stat-label">Receita</span><div className="stat-value">{formatarPreco(relatorio.totalReceita)}</div></div>
      </div>
      <div className="glass admin-sales-card">
        <h3 className="admin-sales-title">Reservas por Filme</h3>
        <table className="custom-table"><thead><tr><th>Filme</th><th className="table-cell-right">Ingressos</th></tr></thead>
          <tbody>{relatorio.filmes.map((item) => <tr key={item.nomeFilme}><td className="table-cell-bold">{item.nomeFilme}</td><td className="table-cell-right">{item.totalReservas}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
};
export default AdminDashboard;
