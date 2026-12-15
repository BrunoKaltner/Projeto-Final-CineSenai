import { useState } from 'react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import './admin.css';

export const AdminUsuarios = () => {
  const [usuarioId, setUsuarioId] = useState('');
  const { showToast } = useToast();
  const promover = async (e) => {
    e.preventDefault();
    try {
      await api.admin.promoverUsuario(usuarioId.trim());
      showToast('Usuário promovido a administrador!');
      setUsuarioId('');
    } catch (err) { showToast(err.message, 'error'); }
  };
  return (
    <div className="container">
      <div className="page-header"><h2 className="page-title">Promover usuário</h2></div>
      <form onSubmit={promover} className="glass usuarios-promo-card">
        <div className="form-group"><label htmlFor="usuarioId">ID do usuário</label><input id="usuarioId" type="text" className="form-control" required value={usuarioId} onChange={(e) => setUsuarioId(e.target.value)} /></div>
        <button type="submit" className="btn btn-primary">Promover para Admin</button>
      </form>
    </div>
  );
};
export default AdminUsuarios;
