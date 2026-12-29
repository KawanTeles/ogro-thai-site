import { Component, type ReactNode, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { site } from '../data/site';
import { enquadramento } from '../three/enquadramento';

const Cena = lazy(() => import('../three/Cena'));

function temWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2'));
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

interface Props {
  golpe: number;
  aoMudarDisponibilidade: (disponivel: boolean) => void;
}

/** Carrega o 3D sob demanda e mostra a imagem reserva quando não há WebGL. */
export function AreaSaco({ golpe, aoMudarDisponibilidade }: Props) {
  const area = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(true);
  const [suportado, setSuportado] = useState(temWebGL);
  const [pronta, setPronta] = useState(false);
  const movimentoReduzido = useReducedMotion() ?? false;

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const observador = new IntersectionObserver(([entrada]) => setVisivel(entrada.isIntersecting));
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    aoMudarDisponibilidade(suportado && pronta);
  }, [suportado, pronta, aoMudarDisponibilidade]);

  const aoFalhar = useCallback(() => setSuportado(false), []);
  const aoFicarPronta = useCallback(() => setPronta(true), []);

  return (
    <div ref={area} className="absolute inset-0 overflow-hidden" role="img" aria-label={site.abertura.descricaoSaco}>
      {!(suportado && pronta) && (
        <picture>
          <source
            media={`(min-aspect-ratio: ${enquadramento.proporcaoLarga * 10}/10)`}
            srcSet={site.imagens.sacoReserva.largo}
          />
          <img
            src={site.imagens.sacoReserva.estreito}
            alt=""
            className="pointer-events-none absolute top-0 h-full w-auto max-w-none -translate-x-1/2 [left:var(--x-estreito)] [@media(min-aspect-ratio:9/10)]:[left:var(--x-largo)]"
            style={
              {
                '--x-estreito': `${enquadramento.estreito.x * 100}%`,
                '--x-largo': `${enquadramento.largo.x * 100}%`,
                // Com WebGL, a imagem não aparece: a cena entra direto.
                visibility: suportado ? 'hidden' : 'visible',
              } as React.CSSProperties
            }
          />
        </picture>
      )}
      {suportado && (
        <div
          className="absolute inset-0 transition-opacity duration-(--duracao-media)"
          style={{ opacity: pronta ? 1 : 0 }}
        >
          <Protecao aoFalhar={aoFalhar}>
            <Suspense fallback={null}>
              <Cena
                visivel={visivel}
                movimentoReduzido={movimentoReduzido}
                golpe={golpe}
                aoFicarPronta={aoFicarPronta}
                aoFalhar={aoFalhar}
              />
            </Suspense>
          </Protecao>
        </div>
      )}
    </div>
  );
}
