import { createContext, useContext, useState } from 'react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [mensagem, setMensagem] = useState(null);   // { texto, tipo } ou null

  const showToast = (texto, tipo = 'success') => {
    setMensagem({ texto, tipo });
    setTimeout(() => setMensagem(null), 3000);
  };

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