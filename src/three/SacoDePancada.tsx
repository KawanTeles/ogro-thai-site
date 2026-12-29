import { useCursor } from '@react-three/drei';
import { type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DirectionalLight, Group, Quaternion, Vector3 } from 'three';
import { site } from '../data/site';
import { Corrente } from './Corrente';
import { enquadramento } from './enquadramento';
import { ALTURA, RAIO, criarCorpo } from './geometria';
import { type Rajada, Poeira } from './Poeira';
import { criarTexturasCouro } from './texturaCouro';

/** Altura das alças entre o topo do saco e o destorcedor. */
const ALCAS = 0.78;
const LIMITE = 0.42;

interface Props {
  movimentoReduzido: boolean;
  /** Muda a cada golpe pedido pelo botão (teclado e leitores de tela). */
  golpe: number;
}

function Alcas() {
  const alcas = useMemo(() => {
    const topo = new Vector3(0, ALCAS, 0);
    return [0.25, 0.75, 1.25, 1.75].map((f) => {
      const base = new Vector3(Math.sin(f * Math.PI) * RAIO * 0.7, -0.03, Math.cos(f * Math.PI) * RAIO * 0.7);
      const direcao = topo.clone().sub(base);
      return {
        base,
        meio: base.clone().add(topo).multiplyScalar(0.5),
        comprimento: direcao.length(),
        giro: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direcao.normalize()),
      };
    });
  }, []);

  return (
    <>
      {alcas.map((a, i) => (
        <group key={i}>
          <mesh position={a.meio} quaternion={a.giro}>
            <boxGeometry args={[0.11, a.comprimento, 0.035]} />
            <meshStandardMaterial color="#1b1411" roughness={0.55} />
          </mesh>
          <mesh position={a.base} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.075, 0.022, 10, 20]} />
            <meshStandardMaterial color="#8d857a" metalness={0.95} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, ALCAS + 0.06, 0]}>
        <torusGeometry args={[0.11, 0.038, 12, 28]} />
        <meshStandardMaterial color="#8d857a" metalness={0.95} roughness={0.28} />
      </mesh>
    </>
  );
}

export function SacoDePancada({ movimentoReduzido, golpe }: Props) {
  const viewport = useThree((s) => s.viewport);
  const largura = useThree((s) => s.size.width);
  const altura = useThree((s) => s.size.height);
  const invalidate = useThree((s) => s.invalidate);

  const pendulo = useRef<Group>(null);
  const saco = useRef<Group>(null);
  const luz = useRef<DirectionalLight>(null);
  const [sobre, setSobre] = useState(false);
  useCursor(sobre);
  const [rajadas, setRajadas] = useState<Rajada[]>([]);
  const proximaRajada = useRef(0);
  const arrastando = useRef(false);
  const ultimoArraste = useRef({ x: 0, y: 0, t: 0, vz: 0 });

  const corpo = useMemo(() => criarCorpo(), []);
  const [fontePronta, setFontePronta] = useState(false);
  useEffect(() => {
    document.fonts
      .load("900 100px 'Big Shoulders Display Variable'")
      .finally(() => setFontePronta(true));
  }, []);
  const texturas = useMemo(
    () => criarTexturasCouro(largura < 700 ? 1024 : 2048, site.nome, fontePronta ? site.modalidade : ''),
    [fontePronta, largura],
  );
  useEffect(() => {
    invalidate();
    return () => Object.values(texturas).forEach((t) => t.dispose());
  }, [texturas, invalidate]);
  useEffect(() => () => corpo.dispose(), [corpo]);

  // Posição e escala derivadas da área visível.
  const larga = viewport.width / viewport.height > enquadramento.proporcaoLarga;
  const quadro = larga
    ? enquadramento.largo
    : altura < 500
      ? enquadramento.baixo
      : enquadramento.estreito;
  const escala = Math.min(
    (viewport.height * quadro.altura) / ALTURA,
    (viewport.width * quadro.larguraMax) / (RAIO * 2),
  );
  const x = viewport.width * (quadro.x - 0.5);
  const topoSaco = viewport.height * (0.5 - quadro.topo);
  const giroY = viewport.height / 2 + 0.6 * escala; // acima da borda da tela
  const corrente = Math.max(0.4, (giroY - topoSaco) / escala - ALCAS);

  // Estado da física: ângulos e velocidades. z = lateral, x = fundo, y = torção.
  const f = useRef({ z: 0, x: 0, y: -0.25, vz: 0, vx: 0, vy: 0, dobra: 0, vdobra: 0 });
  const alvo = useRef({ z: 0, x: 0 });

  const bater = useCallback(
    (lado: number, forca: number) => {
      const e = f.current;
      const k = movimentoReduzido ? 0.18 : 1;
      // Acertar a esquerda empurra para a direita, e sempre para o fundo.
      e.vz += -lado * 0.85 * forca * k;
      e.vx += 0.75 * forca * k;
      e.vy += lado * 2.1 * forca * k;
      e.vdobra += -lado * 0.9 * forca * k;
      invalidate();
      if (!movimentoReduzido && forca > 0.3) {
        const id = proximaRajada.current++;
        const x = Math.max(-1, Math.min(1, lado)) * RAIO * 0.75;
        setRajadas((r) => [...r.slice(-4), { id, posicao: [x, -ALTURA * 0.64, RAIO * 0.55] }]);
      }
    },
    [invalidate, movimentoReduzido],
  );

  const removerRajada = useCallback((id: number) => {
    setRajadas((r) => r.filter((item) => item.id !== id));
  }, []);

  // Um empurrão na entrada mostra que o saco se mexe.
  useEffect(() => {
    if (movimentoReduzido) return;
    const id = window.setTimeout(() => bater(-0.6, 0.45), 500);
    return () => window.clearTimeout(id);
  }, [bater, movimentoReduzido]);

  const ultimoGolpe = useRef(golpe);
  useEffect(() => {
    if (golpe === ultimoGolpe.current) return;
    ultimoGolpe.current = golpe;
    bater(golpe % 2 ? -0.75 : 0.75, 1);
  }, [golpe, bater]);

  useEffect(() => {
    if (movimentoReduzido) return;
    const mover = (ev: PointerEvent) => {
      if (ev.pointerType !== 'mouse' || arrastando.current) return;
      alvo.current.z = (ev.clientX / window.innerWidth - 0.5) * 0.09;
      alvo.current.x = (ev.clientY / window.innerHeight - 0.5) * -0.05;
      invalidate();
    };
    window.addEventListener('pointermove', mover, { passive: true });
    return () => window.removeEventListener('pointermove', mover);
  }, [invalidate, movimentoReduzido]);

  useFrame((_, delta) => {
    const e = f.current;
    const dt = Math.min(delta, 1 / 30);
    const amortecer = movimentoReduzido ? 4 : 0.65;
    e.vz += (-9 * (e.z - alvo.current.z) - amortecer * e.vz) * dt;
    e.vx += (-9 * (e.x - alvo.current.x) - amortecer * e.vx) * dt;
    e.vy += (-2.4 * (e.y + 0.25) - 1.1 * e.vy) * dt;
    e.vdobra += (-60 * e.dobra - 4.5 * e.vdobra) * dt;
    e.z = Math.max(-LIMITE, Math.min(LIMITE, e.z + e.vz * dt));
    e.x = Math.max(-LIMITE, Math.min(LIMITE, e.x + e.vx * dt));
    e.y += e.vy * dt;
    e.dobra += e.vdobra * dt;

    pendulo.current?.rotation.set(e.x, 0, e.z);
    saco.current?.rotation.set(0, e.y, e.dobra);
    if (luz.current) luz.current.position.x = -5 + alvo.current.z * 14;

    const energia =
      Math.abs(e.vz) + Math.abs(e.vx) + Math.abs(e.vy) + Math.abs(e.vdobra) +
      Math.abs(e.z - alvo.current.z) + Math.abs(e.x - alvo.current.x) + Math.abs(e.y + 0.25);
    // Em repouso a cena para de renderizar.
    if (energia > 0.002) invalidate();
  });

  const clicar = (ev: ThreeEvent<MouseEvent>) => {
    ev.stopPropagation();
    if (ev.delta > 10 || !saco.current) return; // arrasto não é golpe
    const centro = saco.current.getWorldPosition(new Vector3());
    const lado = Math.max(-1, Math.min(1, (ev.point.x - centro.x) / (RAIO * escala)));
    bater(Math.abs(lado) < 0.2 ? Math.sign(lado || 1) * 0.2 : lado, 1);
  };

  // Arraste com o mouse: segura e puxa o saco, solta para balançar de verdade.
  const iniciarArraste = (ev: ThreeEvent<PointerEvent>) => {
    if (ev.pointerType !== 'mouse' || movimentoReduzido) return;
    ev.stopPropagation();
    arrastando.current = true;
    ultimoArraste.current = { x: ev.clientX, y: ev.clientY, t: performance.now(), vz: 0 };
    (ev.target as Element)?.setPointerCapture?.(ev.pointerId);
  };

  const moverArraste = (ev: ThreeEvent<PointerEvent>) => {
    if (!arrastando.current) return;
    ev.stopPropagation();
    const agora = performance.now();
    const dt = Math.max(1, agora - ultimoArraste.current.t) / 1000;
    const dx = ev.clientX - ultimoArraste.current.x;
    const dy = ev.clientY - ultimoArraste.current.y;
    alvo.current.z = Math.max(-LIMITE, Math.min(LIMITE, alvo.current.z + dx * 0.0022));
    alvo.current.x = Math.max(-LIMITE, Math.min(LIMITE, alvo.current.x - dy * 0.0012));
    ultimoArraste.current = { x: ev.clientX, y: ev.clientY, t: agora, vz: dx / dt };
    invalidate();
  };

  const soltarArraste = (ev: ThreeEvent<PointerEvent>) => {
    if (!arrastando.current) return;
    ev.stopPropagation();
    arrastando.current = false;
    const impulso = ultimoArraste.current.vz / 480;
    alvo.current.z = 0;
    alvo.current.x = 0;
    if (Math.abs(impulso) > 0.08) bater(Math.max(-1, Math.min(1, impulso)), Math.min(1.4, Math.abs(impulso)));
  };

  return (
    <>
      <hemisphereLight args={['#3a302a', '#050403', 0.7]} />
      {/* Luz lateral dura, à esquerda. */}
      <directionalLight ref={luz} position={[-5, 1.4, 1.6]} intensity={4.6} color="#ffe2c2" />
      {/* Contorno no lado oposto, para soltar o saco do fundo. */}
      <directionalLight position={[4, 2.5, -3]} intensity={3.4} color="#ede6da" />
      <directionalLight position={[1, -1, 5]} intensity={0.35} color="#ede6da" />

      <group ref={pendulo} position={[x, giroY, 0]} scale={escala}>
        <Corrente comprimento={corrente} />
        <group ref={saco} position={[0, -corrente - ALCAS, 0]}>
          <Alcas />
          <group
            onClick={clicar}
            onPointerDown={iniciarArraste}
            onPointerMove={moverArraste}
            onPointerUp={soltarArraste}
            onPointerOver={() => setSobre(true)}
            onPointerOut={() => setSobre(false)}
          >
            <mesh geometry={corpo}>
              <meshPhysicalMaterial
                {...texturas}
                bumpScale={2.2}
                roughness={0.82}
                clearcoat={0.22}
                clearcoatRoughness={0.45}
              />
            </mesh>
          </group>
          <Poeira rajadas={rajadas} aoRemover={removerRajada} />
        </group>
      </group>
    </>
  );
}
