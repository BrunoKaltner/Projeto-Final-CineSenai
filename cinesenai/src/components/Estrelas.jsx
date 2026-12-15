export const Estrelas = ({ nota, aoEscolher }) => (
  <div className="star-rating" aria-label={`Nota ${nota} de 5`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type="button"
        className={aoEscolher ? 'star-btn' : 'star-btn star-btn--readonly'}
        onClick={() => aoEscolher && aoEscolher(n)}
        disabled={!aoEscolher}
        aria-label={`${n} ${n === 1 ? 'estrela' : 'estrelas'}`}
        style={{ color: n <= nota ? '#f59e0b' : 'rgba(255,255,255,0.15)' }}
      >★</button>
    ))}
  </div>
);
