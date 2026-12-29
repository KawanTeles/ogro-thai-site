import { useScroll } from 'framer-motion';
import { Component, type ReactNode, type RefObject, Suspense, lazy, useEffect, useRef, useState } from 'react';

const Luva = lazy(() => import('../three/Luva'));

function temWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
}

class Protecao extends Component<{ aoFalhar: () => void; children: ReactNode }, { erro: boolean }> {
  state = { erro: false };
  static getDerivedStateFromError() {
    return { erro: true };
  }
  componentDidCatch() {
    this.props.aoFalhar();
  }
  render() {
    return this.state.erro ? null : this.props.children;
  }
}

/** Enfeite decorativo: carrega sob demanda e some se não houver WebGL. */
export function LuvaGiro({ alvo, movimentoReduzido }: { alvo: RefObject<HTMLElement | null>; movimentoReduzido: boolean }) {
  const area = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);
  const [suportado, setSuportado] = useState(temWebGL);
  const rotacao = useRef(0);
  const { scrollYProgress } = useScroll({ target: alvo, offset: ['start end', 'end start'] });

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entrada]) => setVisivel(entrada.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (movimentoReduzido) return;
    return scrollYProgress.on('change', (v) => {
      rotacao.current = v;
    });
  }, [scrollYProgress, movimentoReduzido]);

  if (!suportado) return null;

  return (
    <div ref={area} className="h-full w-full" aria-hidden="true">
      <Protecao aoFalhar={() => setSuportado(false)}>
        <Suspense fallback={null}>
          <Luva visivel={visivel && !movimentoReduzido} rotacaoRef={rotacao} />
        </Suspense>
      </Protecao>
    </div>
  );
}
