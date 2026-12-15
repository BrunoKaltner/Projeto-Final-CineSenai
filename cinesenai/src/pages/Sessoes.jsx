import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api";
import { Link , useNavigate ,useSearchParams } from "react-router-dom";
import { formatarData, formatarHora, formatarPreco } from "../utils/formatar";
import "./Sessoes.css";
import { useToast } from '../context/ToastContext';

export const Sessoes = () => {    
    const [searchParams] = useSearchParams();
    const filmeId = searchParams.get('filmeId');
    const navigate = useNavigate();
    const { showToast } = useToast();
    //Carregar os dados da pagina
  const [sessoes, setSessoes] = useState([]);
  
  // Função que le da API
  const carregarSessoes = useCallback(async () => {
    try {
        const data = await api.sessoes.listarPorFilme(filmeId);
        setSessoes(data)
    } catch {
        showToast('Erro ao carregar as sessões.', 'error');
    }
  }, [filmeId, showToast]);

  useEffect(
    () => { carregarSessoes() },
    [carregarSessoes]
  )

  return (
        <div className="container">
      <div className="page-header">
        <h2 className="sessoes-title">Sessões disponíveis</h2>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>Voltar</button>
      </div>

      {sessoes.length === 0 && (
        <div className="glass sessoes-empty">
          <h3>Nenhuma sessão disponível</h3>
        </div>
      )}

      <div className="sessoes-list">
        {sessoes.map((sessao) => (
          <Link key={sessao.id} to={`/reservas/nova/${sessao.id}`} className="sessao-link">
            <div className="glass glass-hover sessao-card">
              <div className="sessao-card-left">
                <div>
                  <div className="sessao-horario">{formatarHora(sessao.inicio)}</div>
                  <div className="sessao-data">{formatarData(sessao.inicio)}</div>
                </div>
                <div className="sessao-sala">{sessao.sala.nome}</div>
              </div>
              <div className="sessao-preco">{formatarPreco(sessao.preco)}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )

};

export default Sessoes;
