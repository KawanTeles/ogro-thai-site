import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

/** Gerador pseudoaleatório fixo: o couro sai igual em toda visita. */
function criarSorteio(semente: number) {
  let s = semente;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Posições verticais (0 = topo da textura) das faixas de couro preto. */
const FAIXAS = [
  { de: 0.115, ate: 0.19 },
  { de: 0.81, ate: 0.875 },
];
const COSTURAS_VERTICAIS = [0.125, 0.375, 0.625, 0.875];

/**
 * Desenha cor, relevo e brilho do couro em canvas, sem depender de arquivos.
 * A coordenada x = 0.5 é a frente do saco.
 */
export function criarTexturasCouro(tamanho: number, marca: string, modalidade: string) {
  const sorteio = criarSorteio(7);
  const t = tamanho;
  const [cor, relevo, brilho] = [0, 1, 2].map(() => {
    const c = document.createElement('canvas');
    c.width = c.height = t;
    return c.getContext('2d')!;
  });

  cor.fillStyle = '#571a12';
  cor.fillRect(0, 0, t, t);
  relevo.fillStyle = '#808080';
  relevo.fillRect(0, 0, t, t);
  brilho.fillStyle = '#8c8c8c';
  brilho.fillRect(0, 0, t, t);

  const mancha = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rgb: string, a: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${a})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };

  // Desgaste e suor: manchas largas de tom e de brilho.
  for (let i = 0; i < 220; i++) {
    const x = sorteio() * t;
    const y = sorteio() * t;
    const r = (0.02 + sorteio() * 0.11) * t;
    mancha(cor, x, y, r, sorteio() > 0.55 ? '150,70,44' : '22,6,4', 0.2);
    mancha(brilho, x, y, r, sorteio() > 0.5 ? '60,60,60' : '200,200,200', 0.35);
  }

  // Zona de impacto, na altura dos golpes.
  for (let i = 0; i < 60; i++) {
    const x = (0.5 + (sorteio() - 0.5) * 0.42) * t;
    const y = (0.66 + (sorteio() - 0.5) * 0.2) * t;
    mancha(cor, x, y, (0.01 + sorteio() * 0.045) * t, '176,112,80', 0.17);
  }

  // Grão do couro.
  const graos = Math.round(t * t * 0.035);
  for (let i = 0; i < graos; i++) {
    const x = sorteio() * t;
    const y = sorteio() * t;
    const r = 0.6 + sorteio() * (t / 700);
    const claro = sorteio() > 0.5;
    relevo.fillStyle = claro ? 'rgba(190,190,190,0.55)' : 'rgba(60,60,60,0.55)';
    relevo.fillRect(x, y, r * 1.6, r * 1.6);
    cor.fillStyle = claro ? 'rgba(200,120,90,0.07)' : 'rgba(0,0,0,0.16)';
    cor.fillRect(x, y, r * 1.6, r * 1.6);
  }

  // Vincos e riscos.
  for (let i = 0; i < 260; i++) {
    const x = sorteio() * t;
    const y = sorteio() * t;
    const c = (0.008 + sorteio() * 0.05) * t;
    const a = (sorteio() - 0.5) * 0.9;
    for (const [ctx, estilo] of [
      [relevo, 'rgba(40,40,40,0.5)'],
      [cor, sorteio() > 0.6 ? 'rgba(214,150,118,0.22)' : 'rgba(10,2,1,0.3)'],
    ] as const) {
      ctx.strokeStyle = estilo;
      ctx.lineWidth = Math.max(1, t / 1100);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + c / 2, y + Math.sin(a) * c * 0.8, x + c, y + Math.sin(a) * c);
      ctx.stroke();
    }
  }

  const linhaCosturada = (x1: number, y1: number, x2: number, y2: number) => {
    const desenhar = (
      ctx: CanvasRenderingContext2D,
      estilo: string,
      largura: number,
      traco: number[],
    ) => {
      ctx.strokeStyle = estilo;
      ctx.lineWidth = largura;
      ctx.lineCap = 'round';
      ctx.setLineDash(traco);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const ponto = [t * 0.011, t * 0.008];
    desenhar(cor, 'rgba(0,0,0,0.35)', t * 0.01, []);
    desenhar(cor, '#c9b594', t * 0.0036, ponto);
    desenhar(relevo, '#2c2c2c', t * 0.01, []);
    desenhar(relevo, '#f0f0f0', t * 0.0042, ponto);
  };

  // Gomos: emenda funda e uma costura de cada lado.
  for (const u of COSTURAS_VERTICAIS) {
    const x = u * t;
    cor.fillStyle = 'rgba(0,0,0,0.55)';
    cor.fillRect(x - t * 0.0025, 0, t * 0.005, t);
    relevo.fillStyle = '#101010';
    relevo.fillRect(x - t * 0.003, 0, t * 0.006, t);
    linhaCosturada(x - t * 0.012, 0, x - t * 0.012, t);
    linhaCosturada(x + t * 0.012, 0, x + t * 0.012, t);
  }

  for (const { de, ate } of FAIXAS) {
    const y = de * t;
    const h = (ate - de) * t;
    cor.fillStyle = 'rgba(12,9,8,0.93)';
    cor.fillRect(0, y, t, h);
    relevo.fillStyle = 'rgba(210,210,210,0.3)';
    relevo.fillRect(0, y, t, h);
    linhaCosturada(0, y + t * 0.011, t, y + t * 0.011);
    linhaCosturada(0, y + h - t * 0.011, t, y + h - t * 0.011);
  }

  // Marca pintada na frente, já gasta pelos golpes.
  const impressao = document.createElement('canvas');
  impressao.width = impressao.height = t;
  const p = impressao.getContext('2d')!;
  p.fillStyle = '#e6ddcd';
  p.textAlign = 'center';
  p.textBaseline = 'middle';
  const fonte = "'Big Shoulders Display Variable', 'Arial Narrow', sans-serif";
  const larguraGomo = t * 0.215;
  p.font = `900 ${t * 0.13}px ${fonte}`;
  marca
    .toUpperCase()
    .split(' ')
    .forEach((palavra, i) => p.fillText(palavra, t * 0.5, t * (0.34 + i * 0.105), larguraGomo));
  p.font = `700 ${t * 0.042}px ${fonte}`;
  p.fillText(modalidade.toUpperCase(), t * 0.5, t * 0.535, larguraGomo);
  p.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 2600; i++) {
    p.globalAlpha = 0.3 + sorteio() * 0.6;
    const r = sorteio() * t * 0.003;
    p.fillRect(t * (0.37 + sorteio() * 0.26), t * (0.27 + sorteio() * 0.29), r * 2, r);
  }
  cor.globalAlpha = 0.9;
  cor.drawImage(impressao, 0, 0);
  cor.globalAlpha = 1;

  const [map, bumpMap, roughnessMap] = [cor, relevo, brilho].map((ctx) => {
    const textura = new CanvasTexture(ctx.canvas);
    textura.wrapS = RepeatWrapping;
    textura.anisotropy = 8;
    return textura;
  });
  map.colorSpace = SRGBColorSpace;
  return { map, bumpMap, roughnessMap };
}
