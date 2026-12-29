import { useLayoutEffect, useRef } from 'react';
import { InstancedMesh, Object3D } from 'three';

const PASSO = 0.2;

/** Corrente de elos alternados, do ponto de giro (y = 0) até y = -comprimento. */
export function Corrente({ comprimento }: { comprimento: number }) {
  const ref = useRef<InstancedMesh>(null);
  const total = Math.max(1, Math.ceil(comprimento / PASSO));

  useLayoutEffect(() => {
    const malha = ref.current;
    if (!malha) return;
    const elo = new Object3D();
    for (let i = 0; i < total; i++) {
      elo.position.set(0, -comprimento + PASSO * (i + 0.5), 0);
      elo.rotation.set(0, i % 2 ? Math.PI / 2 : 0, 0);
      elo.scale.set(1, 1.55, 1);
      elo.updateMatrix();
      malha.setMatrixAt(i, elo.matrix);
    }
    malha.instanceMatrix.needsUpdate = true;
    malha.computeBoundingSphere();
  }, [comprimento, total]);

  return (
    <instancedMesh key={total} ref={ref} args={[undefined, undefined, total]}>
      <torusGeometry args={[0.082, 0.026, 10, 24]} />
      <meshStandardMaterial color="#8d857a" metalness={0.95} roughness={0.34} />
    </instancedMesh>
  );
}
