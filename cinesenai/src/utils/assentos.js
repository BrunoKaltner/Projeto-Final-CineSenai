// Peça pronta: transforma a lista [A1, A2, B1...] em fileiras
// [{ fileira: 'A', assentos: [A1, A2] }, { fileira: 'B', assentos: [B1] }]
export const agruparPorFileira = (assentos) => {
  const grupos = {};
  assentos.forEach((assento) => {
    if (!grupos[assento.fileira]) grupos[assento.fileira] = [];
    grupos[assento.fileira].push(assento);
  });
  return Object.keys(grupos).sort().map((fileira) => ({
    fileira,
    assentos: grupos[fileira].sort((a, b) => a.numero - b.numero),
  }));
};