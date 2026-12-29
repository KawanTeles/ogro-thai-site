import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { type MutableRefObject, useEffect, useRef } from 'react';
import type { Group } from 'three';

function Modelo({ rotacaoRef }: { rotacaoRef: MutableRefObject<number> }) {
  const grupo = useRef<Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => invalidate(), [invalidate]);

  useFrame((_, delta) => {
    const g = grupo.current;
    if (!g) return;
    const alvo = rotacaoRef.current * Math.PI * 2;
    const novo = g.rotation.y + (alvo - g.rotation.y) * Math.min(1, delta * 4);
    g.rotation.y = novo;
    g.rotation.x = 0.15 + Math.sin(alvo * 0.6) * 0.1;
    if (Math.abs(alvo - novo) > 0.0006) invalidate();
  });

  return (
    <group ref={grupo} rotation={[0.15, 0, 0.12]}>
      <mesh position={[0, 0.18, 0]}>
        <capsuleGeometry args={[0.6, 0.5, 6, 16]} />
        <meshStandardMaterial color="#c8321e" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.44, 0.5, 0.46, 20]} />
        <meshStandardMaterial color="#1b1411" roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.45, 0.05, 10, 24]} />
        <meshStandardMaterial color="#ede6da" roughness={0.5} />
      </mesh>
      {[-0.26, 0.04, 0.34].map((x, i) => (
        <mesh key={i} position={[x * 0.85, 0.48, 0.4]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.16, 0.2, 0.1]} />
          <meshStandardMaterial color="#8f241a" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/** Par... na verdade uma luva só, girando conforme a rolagem da seção. */
export default function Luva({ visivel, rotacaoRef }: { visivel: boolean; rotacaoRef: MutableRefObject<number> }) {
  return (
    <Canvas frameloop={visivel ? 'demand' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 3.4], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[-3, 2, 3]} intensity={2.4} color="#ffdcb8" />
      <directionalLight position={[3, -1, -2]} intensity={0.9} />
      <Modelo rotacaoRef={rotacaoRef} />
    </Canvas>
  );
}
