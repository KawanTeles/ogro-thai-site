import { Environment, Lightformer } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { SacoDePancada } from './SacoDePancada';

interface Props {
  visivel: boolean;
  movimentoReduzido: boolean;
  golpe: number;
  aoFicarPronta: () => void;
  aoFalhar: () => void;
}

export default function Cena({ visivel, movimentoReduzido, golpe, aoFicarPronta, aoFalhar }: Props) {
  return (
    <Canvas
      // Só desenha sob demanda, e nunca quando está fora da tela.
      frameloop={visivel ? 'demand' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 12], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      // pan-y: o dedo sobre o saco continua rolando a página.
      style={{ touchAction: 'pan-y' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', aoFalhar, { once: true });
        requestAnimationFrame(() => requestAnimationFrame(aoFicarPronta));
      }}
    >
      <SacoDePancada movimentoReduzido={movimentoReduzido} golpe={golpe} />
      {/* Reflexos gerados localmente, para o metal e o verniz do couro. */}
      <Environment resolution={128} frames={1} environmentIntensity={0.55}>
        <Lightformer intensity={3} position={[-6, 2, 2]} scale={[2, 8, 1]} target={[0, 0, 0]} color="#ffdcb8" />
        <Lightformer intensity={1.4} position={[5, 3, -4]} scale={[3, 6, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={0.7} position={[0, 8, 3]} scale={[8, 2, 1]} target={[0, 0, 0]} />
      </Environment>
    </Canvas>
  );
}
