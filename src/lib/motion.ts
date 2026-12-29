/** Curvas e durações de todo o site. Em segundos (Framer Motion). */
export const duracao = {
  rapida: 0.16,
  media: 0.24,
  lenta: 0.34,
} as const;

/** Contagem dos números e deslocamento máximo do parallax (em % da foto). */
export const contagem = 1.2;
export const parallax = 6;

export const curva = {
  entrada: [0.16, 1, 0.3, 1],
  saida: [0.7, 0, 0.84, 0],
  padrao: [0.4, 0, 0.2, 1],
} as const;
