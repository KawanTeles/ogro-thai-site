import { LatheGeometry, Vector2 } from 'three';

export const RAIO = 0.6;
export const ALTURA = 3;
const CANTO = 0.2;

/** Perfil do saco, de baixo para cima, com pontos igualmente espaçados. */
export function criarCorpo() {
  const bruto: Vector2[] = [new Vector2(0.001, -ALTURA)];
  for (let i = 0; i <= 12; i++) {
    const a = -Math.PI / 2 + (i / 12) * (Math.PI / 2);
    bruto.push(new Vector2(RAIO - CANTO + Math.cos(a) * CANTO, -ALTURA + CANTO + Math.sin(a) * CANTO));
  }
  // Barriga leve: o enchimento assenta na parte de baixo.
  for (let i = 1; i < 24; i++) {
    const k = i / 24;
    const y = -ALTURA + CANTO + k * (ALTURA - CANTO * 2);
    bruto.push(new Vector2(RAIO + Math.sin(Math.PI * Math.min(1, k * 1.35)) * 0.022, y));
  }
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * (Math.PI / 2);
    bruto.push(new Vector2(RAIO - CANTO + Math.cos(a) * CANTO, -CANTO + Math.sin(a) * CANTO));
  }
  bruto.push(new Vector2(0.001, 0));

  const acumulado = [0];
  for (let i = 1; i < bruto.length; i++) acumulado.push(acumulado[i - 1] + bruto[i].distanceTo(bruto[i - 1]));
  const total = acumulado[acumulado.length - 1];
  const pontos: Vector2[] = [];
  let j = 1;
  for (let i = 0; i <= 120; i++) {
    const d = (i / 120) * total;
    while (j < bruto.length - 1 && acumulado[j] < d) j++;
    const k = (d - acumulado[j - 1]) / (acumulado[j] - acumulado[j - 1] || 1);
    pontos.push(bruto[j - 1].clone().lerp(bruto[j], k));
  }
  // phiStart = PI coloca o meio da textura (u = 0.5) de frente para a câmera.
  return new LatheGeometry(pontos, 96, Math.PI);
}
