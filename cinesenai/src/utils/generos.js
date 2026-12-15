export const LISTA_GENEROS = [
  { valor: 'ACAO', nome: 'Ação' },
  { valor: 'COMEDIA', nome: 'Comédia' },
  { valor: 'DRAMA', nome: 'Drama' },
  { valor: 'TERROR', nome: 'Terror' },
  { valor: 'ROMANCE', nome: 'Romance' },
  { valor: 'FICCAO_CIENTIFICA', nome: 'Ficção Científica' },
  { valor: 'ANIMACAO', nome: 'Animação' },
  { valor: 'DOCUMENTARIO', nome: 'Documentário' },
  { valor: 'SUSPENSE', nome: 'Suspense' },
  { valor: 'DORAMA', nome: 'Dorama' },
  { valor: 'ESPORTE', nome: 'Esporte' },
  { valor: 'CULT', nome: 'Cult' },
  { valor: 'AVENTURA', nome: 'Aventura' },
  { valor: 'MUSICAL', nome: 'Musical' },
];

export const nomeGenero = (genero) => LISTA_GENEROS.find((item) => item.valor === genero)?.nome || genero;
