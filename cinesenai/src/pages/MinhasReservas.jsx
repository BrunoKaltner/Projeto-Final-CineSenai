import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { formatarData, formatarHora, formatarPreco } from '../utils/formatar';
import './MinhasReservas.css';
import { useToast } from '../context/ToastContext';

export const MinhasReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  const carregarReservas = useCallback(async () => {
    try {
      setReservas(await api.reservas.listarMinhas());
    } catch {
      showToast('Erro ao carregar suas reservas.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    carregarReservas();
  }, [carregarReservas]);

  // 👉 o passo 4 entra aqui
    const cancelar = async (id) => {
    if (!window.confirm('Deseja cancelar esta reserva?')) return;

    try {
      await api.reservas.cancelar(id);
      showToast('Reserva cancelada.');
      await carregarReservas();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (loading) return <p className="container">Carregando reservas...</p>;

    return (
    <div className="container">
      <div className="page-header">
        <div>
          <h2 className="reservas-title">Minhas Reservas</h2>
          <p className="reservas-subtitle">Acompanhe seus ingressos</p>
        </div>
      </div>

      {reservas.length === 0 && (
        <div className="glass reservas-empty">
          <h3>Você ainda não tem reservas</h3>
          <Link to="/" className="btn btn-primary">Ver filmes em cartaz</Link>
        </div>
      )}

      <div className="reservas-list">
        {reservas.map((reserva) => (
          <div key={reserva.id} className="glass reserva-card">
            <div className="reserva-thumb">
              <img src={reserva.sessao.filme.urlPoster} alt="" />
            </div>

            <div className="reserva-details">
              <h3 className="reserva-film-title">{reserva.sessao.filme.titulo}</h3>
              <div className="reserva-meta">
                <span><strong>Sala:</strong> {reserva.sessao.sala.nome}</span>
                <span><strong>Data:</strong> {formatarData(reserva.sessao.inicio)}</span>
                <span><strong>Horário:</strong> {formatarHora(reserva.sessao.inicio)}</span>
                <span><strong>Poltronas:</strong> {reserva.assentos.map((a) => a.fileira + a.numero).join(', ')}</span>
              </div>
            </div>

            <div className="reserva-pricing">
              <div className="reserva-valor">
                <div className="reserva-valor-label">Valor pago:</div>
                <div>{formatarPreco(reserva.assentos.length * reserva.sessao.preco)}</div>
              </div>
              <span className={reserva.status === 'ATIVA' ? 'badge badge-success' : 'badge badge-warning'}>
                {reserva.status === 'ATIVA' ? 'Ativa' : 'Cancelada'}
              </span>
              {/* 📋 o botão Cancelar do passo 4 vai aqui */}
                            {reserva.status === 'ATIVA' && (
                <button onClick={() => cancelar(reserva.id)} className="btn btn-danger reserva-cancel-btn">
                  Cancelar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );   // provisório
};

export default MinhasReservas;
