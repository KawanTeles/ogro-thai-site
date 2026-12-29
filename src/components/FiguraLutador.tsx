import type { MouseEvent } from 'react';

export type Arma = 'punhos' | 'cotovelos' | 'joelhos' | 'canelas';

type Ponto = [number, number];

/** Membro afinado entre duas articulações: dois círculos e as tangentes entre eles. */
function membro([x1, y1]: Ponto, r1: number, [x2, y2]: Ponto, r2: number) {
  const d = Math.hypot(x2 - x1, y2 - y1);
  const a = Math.atan2(y2 - y1, x2 - x1);
  const b = Math.acos((r1 - r2) / d);
  const p = (x: number, y: number, r: number, ang: number) =>
    `${(x + r * Math.cos(ang)).toFixed(1)} ${(y + r * Math.sin(ang)).toFixed(1)}`;
  return (
    `M${p(x1, y1, r1, a + b)}A${r1} ${r1} 0 ${b < Math.PI / 2 ? 1 : 0} 1 ${p(x1, y1, r1, a - b)}` +
    `L${p(x2, y2, r2, a - b)}A${r2} ${r2} 0 ${b > Math.PI / 2 ? 1 : 0} 1 ${p(x2, y2, r2, a + b)}Z`
  );
}

const entre = ([x1, y1]: Ponto, [x2, y2]: Ponto, k: number): Ponto => [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];

// Guarda de frente: perna esquerda da imagem à frente.
const ombroE: Ponto = [146, 164];
const ombroD: Ponto = [254, 164];
const cotoveloE: Ponto = [104, 244];
const cotoveloD: Ponto = [296, 240];
const punhoE: Ponto = [148, 168];
const punhoD: Ponto = [252, 160];
const luvaE: Ponto = [157, 138];
const luvaD: Ponto = [243, 128];
const quadrilE: Ponto = [176, 318];
const quadrilD: Ponto = [224, 318];
const joelhoE: Ponto = [140, 432];
const joelhoD: Ponto = [266, 428];
const tornozeloE: Ponto = [122, 546];
const tornozeloD: Ponto = [288, 540];

// Luva desenhada em torno de (0, 0), com o punho para baixo.
const LUVA =
  'M-22 12C-31 -8 -26 -32 -2 -34C22 -36 31 -18 28 0C27 10 21 17 15 21L13 38Q0 43 -13 38L-14 22C-17 20 -20 16 -22 12Z';
const POLEGAR = 'M17 -8C5 -8 1 6 10 17';
const PUNHO_LUVA = 'M-14 24Q0 29 14 24';
const posicaoLuva = ([x, y]: Ponto, giro: number) => `translate(${x} ${y}) rotate(${giro})`;
const giroE = posicaoLuva(luvaE, 14);
const giroD = `${posicaoLuva(luvaD, -14)} scale(-1 1)`;

/** Partes unidas sob um único contorno: primeiro o traço, depois o preenchimento. */
function Silhueta({ partes, cor }: { partes: string[]; cor: string }) {
  return (
    <>
      {partes.map((d) => (
        <path key={`c${d}`} d={d} fill={cor} strokeWidth="7" />
      ))}
      {partes.map((d) => (
        <path key={d} d={d} fill={cor} stroke="none" />
      ))}
    </>
  );
}

const regioes: Record<Exclude<Arma, 'punhos'>, string[]> = {
  cotovelos: [
    membro(entre(cotoveloE, ombroE, 0.34), 17, cotoveloE, 17),
    membro(cotoveloE, 17, entre(cotoveloE, punhoE, 0.34), 15),
    membro(entre(cotoveloD, ombroD, 0.34), 17, cotoveloD, 17),
    membro(cotoveloD, 17, entre(cotoveloD, punhoD, 0.34), 15),
  ],
  joelhos: [
    membro(entre(joelhoE, quadrilE, 0.25), 24, joelhoE, 21),
    membro(joelhoE, 21, entre(joelhoE, tornozeloE, 0.17), 19),
    membro(entre(joelhoD, quadrilD, 0.25), 24, joelhoD, 21),
    membro(joelhoD, 21, entre(joelhoD, tornozeloD, 0.17), 19),
  ],
  canelas: [
    membro(entre(joelhoE, tornozeloE, 0.24), 20, entre(joelhoE, tornozeloE, 0.93), 11),
    membro(entre(joelhoD, tornozeloD, 0.24), 20, entre(joelhoD, tornozeloD, 0.93), 11),
  ],
};

interface Props {
  ativa: Arma;
  aoEscolher: (arma: Arma) => void;
}

const PELE = '#d8cfc0';
const SOMBRA = '#a89d8c';
const COURO = '#3b3431';

/**
 * Ilustração própria do lutador. É decorativa para leitores de tela:
 * a escolha também acontece pelos botões ao lado.
 */
export function FiguraLutador({ ativa, aoEscolher }: Props) {
  const clicar = (e: MouseEvent<SVGElement>) => {
    const arma = (e.target as SVGElement).closest<SVGElement>('[data-arma]')?.dataset.arma;
    if (arma) aoEscolher(arma as Arma);
  };

  const realce = (arma: Arma) => ({
    className: 'transition-opacity duration-(--duracao-media)',
    style: { opacity: ativa === arma ? 1 : 0 },
  });

  return (
    <svg viewBox="70 30 260 560" aria-hidden="true" className="mx-auto block h-full w-auto max-w-full" onClick={clicar}>
      <g stroke="#0c0b0a" strokeWidth="3.5" strokeLinejoin="round">
        {/* Pernas */}
        <Silhueta
          cor={SOMBRA}
          partes={[
            membro(quadrilD, 34, joelhoD, 19),
            membro(joelhoD, 19, tornozeloD, 10),
            'M280 534q14 -4 22 8l22 18q6 10 -8 11l-30 -3q-12 -4 -12 -14z',
          ]}
        />
        <Silhueta
          cor={PELE}
          partes={[
            membro(quadrilE, 34, joelhoE, 19),
            membro(joelhoE, 19, tornozeloE, 10),
            'M130 540q-14 -4 -22 8l-24 20q-6 10 8 11l32 -3q12 -4 12 -14z',
          ]}
        />

        {/* Tronco e cabeça */}
        <path fill={SOMBRA} d={membro([200, 100], 17, [200, 152], 20)} />
        <path
          fill={PELE}
          d="M200 140q26 2 62 14q8 24 -10 44q-14 36 -18 62q-2 24 6 42h-80q8 -18 6 -42q-4 -26 -18 -62q-18 -20 -10 -44q36 -12 62 -14z"
        />
        <path fill="none" stroke={SOMBRA} strokeWidth="2.5" d="M164 196q18 12 34 2M236 196q-18 12 -34 2M200 208v76" />
        <path fill={PELE} d="M200 58c21 0 31 15 31 36c0 24 -15 42 -31 42s-31 -18 -31 -42c0 -21 10 -36 31 -36z" />
        <path fill={COURO} d="M169 92c-3 -28 12 -42 31 -42s34 14 31 42c-6 -16 -17 -20 -31 -20s-25 4 -31 20z" />
        <path fill="none" strokeWidth="3" strokeLinecap="round" d="M182 97h11M207 97h11" />

        {/* Short de muay thai: curto, aberto nas laterais, cós alto. */}
        <path fill={COURO} d="M161 298h78q14 40 34 82q-24 18 -52 8l-21 -40l-21 40q-28 10 -52 -8q20 -42 34 -82z" />
        <path fill="#b8893b" d="M160 288h80l3 24h-86z" />
        <text
          x="200"
          y="306"
          textAnchor="middle"
          stroke="none"
          fill="#0c0b0a"
          fontSize="17"
          className="font-titulo font-black"
        >
          OGRO
        </text>
        <path fill="none" stroke="#ede6da" strokeWidth="2.5" d="M156 340q-8 24 -18 40M244 340q8 24 18 40" />

        {/* Braços */}
        <Silhueta cor={PELE} partes={[membro(ombroE, 25, cotoveloE, 15), membro(cotoveloE, 15, punhoE, 12)]} />
        <Silhueta cor={SOMBRA} partes={[membro(ombroD, 25, cotoveloD, 15), membro(cotoveloD, 15, punhoD, 12)]} />
        {/* Prajied: faixa no braço, com a ponta solta. */}
        {(
          [
            [ombroE, cotoveloE, -1],
            [ombroD, cotoveloD, 1],
          ] as const
        ).map(([ombro, cotovelo, lado]) => {
          const [x, y] = entre(ombro, cotovelo, 0.58);
          const ang = (Math.atan2(cotovelo[1] - ombro[1], cotovelo[0] - ombro[0]) * 180) / Math.PI;
          return (
            <g key={lado} stroke="#b8893b">
              <path d="M0 -19V19" strokeWidth="9" transform={`translate(${x} ${y}) rotate(${ang})`} />
              <path d={`M${x + lado * 17} ${y}q${lado * 8} 12 ${lado * 2} 30`} fill="none" strokeWidth="3" />
            </g>
          );
        })}

        {[giroE, giroD].map((t) => (
          <g key={t} transform={t}>
            <path fill={COURO} d={LUVA} />
            <path fill="none" stroke="#ede6da" strokeWidth="2" d={POLEGAR} />
            <path fill="none" stroke="#ede6da" strokeWidth="4" d={PUNHO_LUVA} />
          </g>
        ))}
      </g>

      <g data-arma="punhos" className="cursor-pointer">
        {[giroE, giroD].map((t) => (
          <g key={t} transform={t} {...realce('punhos')} pointerEvents="all">
            <path d={LUVA} fill="#c8321e" />
            <path d={`${POLEGAR}${PUNHO_LUVA}`} fill="none" stroke="#ede6da" strokeWidth="2.5" />
          </g>
        ))}
      </g>
      {(Object.keys(regioes) as (keyof typeof regioes)[]).map((arma) => (
        <g key={arma} data-arma={arma} className="cursor-pointer">
          <g {...realce(arma)} fill="#c8321e" pointerEvents="all">
            {regioes[arma].map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}
