/**
 * Onde o saco fica dentro da abertura, em frações da área.
 * As imagens reserva (sem WebGL) são renderizadas com os mesmos valores.
 */
export const enquadramento = {
  /** Celular e telas em pé: o saco ocupa sua própria caixa, centralizado. */
  estreito: { x: 0.5, topo: 0.22, altura: 0.46, larguraMax: 0.56 },
  /** Celular com menos de 500 px de altura útil. */
  baixo: { x: 0.5, topo: 0.2, altura: 0.4, larguraMax: 0.46 },
  /** Telas largas: coluna direita da abertura, dedicada ao saco. */
  largo: { x: 0.5, topo: 0.22, altura: 0.58, larguraMax: 0.62 },
  /** Proporção largura/altura a partir da qual a tela é considerada larga. */
  proporcaoLarga: 0.9,
};
