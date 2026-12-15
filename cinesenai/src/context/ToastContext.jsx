import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [mensagem, setMensagem] = useState(null);   // { texto, tipo } ou null
  const timer = useRef(null);

  const showToast = useCallback((texto, tipo = 'success') => {
    clearTimeout(timer.current);
    setMensagem({ texto, tipo });
    timer.current = setTimeout(() => setMensagem(null), 3000);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {mensagem && (
        <div className="toast-container">
          <div className={`toast toast-${mensagem.tipo}`}>{mensagem.texto}</div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
