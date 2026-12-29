/**
 * Onde o saco fica dentro da abertura, em frações da área.
 * As imagens reserva (sem WebGL) são renderizadas com os mesmos valores.
 */
export const enquadramento = {
  /** Celular e telas em pé: saco grande, corrente saindo quase do topo da caixa. */
  estreito: { x: 0.5, topo: 0.4, altura: 0.8, larguraMax: 0.6 },
  /** Celular com menos de 500 px de altura útil. */
  baixo: { x: 0.5, topo: 0.34, altura: 0.7, larguraMax: 0.5 },
  /** Telas largas: coluna direita da abertura, dedicada ao saco. */
  largo: { x: 0.5, topo: 0.42, altura: 0.84, larguraMax: 0.62 },
  /** Proporção largura/altura a partir da qual a tela é considerada larga. */
  proporcaoLarga: 0.9,
};
