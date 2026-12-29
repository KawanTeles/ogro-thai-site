import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { Mesh, MeshBasicMaterial } from 'three';

const VIDA = 0.55;

interface Props {
  posicao: [number, number, number];
  direcao: [number, number, number];
  aoTerminar: () => void;
}

/** Uma partícula de poeira: sobe um pouco, se espalha e desaparece. */
function Particula({ posicao, direcao, aoTerminar }: Props) {
  const malha = useRef<Mesh>(null);
  const material = useRef<MeshBasicMaterial>(null);
  const idade = useRef(0);
  const invalidate = useThree((s) => s.invalidate);

  useFrame((_, delta) => {
    idade.current += delta;
    const t = idade.current / VIDA;
    if (t >= 1 || !malha.current || !material.current) {
      if (t >= 1) aoTerminar();
      return;
    }
    malha.current.position.set(
      posicao[0] + direcao[0] * t,
      posicao[1] + direcao[1] * t - t * t * 0.6,
      posicao[2] + direcao[2] * t,
    );
    const escala = 0.05 + t * 0.05;
    malha.current.scale.setScalar(escala);
    material.current.opacity = 0.5 * (1 - t);
    invalidate();
  });

  return (
    <mesh ref={malha} position={posicao}>
      <circleGeometry args={[1, 8]} />
      <meshBasicMaterial ref={material} color="#cbb89a" transparent opacity={0.5} depthWrite={false} />
    </mesh>
  );
}

export interface Rajada {
  id: number;
  posicao: [number, number, number];
}

/** Poeira discreta liberada no instante do impacto contra o saco. */
export function Poeira({ rajadas, aoRemover }: { rajadas: Rajada[]; aoRemover: (id: number) => void }) {
  return (
    <>
      {rajadas.map((r) =>
        Array.from({ length: 5 }, (_, i) => {
          const ang = (i / 5) * Math.PI * 2 + r.id;
          const raio = 0.18 + (i % 3) * 0.05;
          return (
            <Particula
              key={`${r.id}-${i}`}
              posicao={r.posicao}
              direcao={[Math.cos(ang) * raio, 0.1 + (i % 2) * 0.08, Math.sin(ang) * raio * 0.6]}
              aoTerminar={() => i === 0 && aoRemover(r.id)}
            />
          );
        }),
      )}
    </>
  );
}
