import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { formatarData, formatarHora, formatarPreco } from '../utils/formatar';
import { agruparPorFileira } from '../utils/assentos';
import './ReservaAssentos.css';
import { useToast } from '../context/ToastContext';

export const ReservaAssentos = () => {
  const { sessaoId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  // Cria uma variavel no React
  const [sessao, setSessao] = useState(null);
  const [assentos, setAssentos] = useState([]);


  //Função que carrega a sessão e o assento
  //Assincrona - Realiza ações que podem demorar (async/await)
  const carregar = useCallback(async () => {
    try {
      setSessao(await api.sessoes.buscarPorId(sessaoId));
      setAssentos(await api.sessoes.listarAssentos(sessaoId));
    } catch {
      showToast('Erro ao carregar a sessão.', 'error');
    }
  }, [sessaoId, showToast]);

  // useEffect - Realiza uma ação quando o site abre
  // Quando o site abrir carregue
  // Tambem carregue se o sessaoId mudar
  useEffect(() => {
    carregar();
  }, [carregar]);

  // 👉 o passo 3 entra aqui

    const [selecionados, setSelecionados] = useState([]);   // ids das poltronas marcadas

  const clicarAssento = (assento) => {
    if (selecionados.includes(assento.id)) {
      setSelecionados(selecionados.filter((id) => id !== assento.id));   // desmarca
    } else {
      setSelecionados([...selecionados, assento.id]);                     // marca
    }
  };

  const classeDoAssento = (assento) => {
    if (!assento.disponivel) return 'seat occupied';
    if (selecionados.includes(assento.id)) return 'seat selected';
    return 'seat available';
  };
  const reservar = async () => {
    try {
      await api.reservas.criar(sessaoId, selecionados);
      showToast('Reserva realizada! Bom filme.');
      navigate('/minhas-reservas');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };
  if (!sessao) return <p className="container">Carregando...</p>;

  const fileiras = agruparPorFileira(assentos);
    const total = selecionados.length * sessao.preco;
  const escolhidos = assentos.filter((assento) => selecionados.includes(assento.id));

    return (
    <div className="container">
      <div className="glass sessao-info-bar">
        <div className="sessao-thumb">
          <img src={sessao.filme.urlPoster} alt="" />
        </div>
        <div className="sessao-info">
          <h2 className="sessao-film-title">{sessao.filme.titulo}</h2>
          <div className="sessao-meta">
            <span><strong>Sala:</strong> {sessao.sala.nome}</span>
            <span><strong>Data:</strong> {formatarData(sessao.inicio)}</span>
            <span><strong>Horário:</strong> {formatarHora(sessao.inicio)}</span>
            <span><strong>Ingresso:</strong> {formatarPreco(sessao.preco)}</span>
          </div>
        </div>
        <button onClick={() => navigate(-1)} className="btn btn-secondary sessao-back-btn">Voltar</button>
      </div>

      <div className="reserva-layout">
        <div className="glass seating-area">
          <h3 className="seating-title">Escolha suas Poltronas</h3>
          <div className="screen">TELA</div>

          <div className="seating-chart-container">
            {fileiras.map((grupo) => (
              <div key={grupo.fileira} className="seating-row">
                <span className="row-label">{grupo.fileira}</span>
                {grupo.assentos.map((assento) => (
                  <button
                    key={assento.id}
                    className={classeDoAssento(assento)}
                    onClick={() => clicarAssento(assento)}
                    disabled={!assento.disponivel}
                  >
                    {assento.numero}
                  </button>
                ))}
                <span className="row-label">{grupo.fileira}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 📋 o resumo do passo 5 vai aqui */}
                <div className="glass reserva-summary">
          <h3 className="summary-title">Resumo do Pedido</h3>

          <div className="summary-rows">
            <div className="summary-row">
              <span className="summary-label">Filme:</span>
              <span className="summary-value-title">{sessao.filme.titulo}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Preço unitário:</span>
              <span>{formatarPreco(sessao.preco)}</span>
            </div>
            <div className="summary-seats-row">
              <span className="summary-label">Poltronas:</span>
              <span className="summary-seats">
                {escolhidos.length === 0 && <span className="summary-no-seats">Nenhuma</span>}
                {escolhidos.map((assento) => (
                  <span key={assento.id} className="badge badge-primary summary-seat-badge">
                    {assento.fileira}{assento.numero}
                  </span>
                ))}
              </span>
            </div>
          </div>

          <div className="summary-total">
            <span className="summary-total-label">Valor Total:</span>
            <span className="summary-total-amount">{formatarPreco(total)}</span>
          </div>

          <button onClick={reservar} className="btn btn-primary summary-book-btn" disabled={selecionados.length === 0}>
            Confirmar {selecionados.length} ingresso(s)
          </button>
        </div>

          
      </div>
    </div>
           
  );
};

export default ReservaAssentos;
