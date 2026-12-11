// Formata data, hora e dinheiro em português
export const formatarData = (iso) => new Date(iso).toLocaleDateString('pt-BR', { timeZone: 'UTC' });

export const formatarHora = (iso) =>
  new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });

export const formatarPreco = (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });