import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { site } from '../data/site';
import { contagem, curva, duracao } from '../lib/motion';
import { Foto } from './Foto';

function Numero({ valor, rotulo }: { valor: number; rotulo: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, amount: 0.6 });
  const reduzido = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduzido) return;
    if (!visivel) {
      el.textContent = '0';
      return;
    }
    const controle = animate(0, valor, {
      duration: contagem,
      ease: curva.entrada,
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controle.stop();
  }, [visivel, valor, reduzido]);

  return (
    <div className="painel px-4 py-4">
      <span className="titulo block text-3xl tabular-nums sm:text-4xl">
        <span className="sr-only">{valor}</span>
        <span ref={ref} aria-hidden="true">
          {valor}
        </span>
      </span>
      <span className="mt-1 block text-xs text-osso/65 sm:text-sm">{rotulo}</span>
    </div>
  );
}

export function Sobre() {
  const { selo, tituloBranco, tituloDestaque, texto, numeros, foto, legenda } = site.sobre;

  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="scroll-mt-24 px-4 py-12 sm:px-8 lg:px-14 lg:py-20">
      <div className="mx-auto grid max-w-[75rem] gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: duracao.media, ease: curva.entrada }}
          className="relative"
        >
          <div className="painel relative overflow-hidden">
            <Foto {...foto} sizes="(min-width: 1024px) 38vw, 90vw" className="aspect-[16/11] w-full object-cover lg:aspect-[4/5]" />
          </div>
          <div className="painel absolute -bottom-4 left-4 max-w-[14rem] bg-preto/95 px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.5)]">
            <p className="m-0 text-sm font-semibold">{legenda.titulo}</p>
            <p className="m-0 text-xs text-osso/65">{legenda.texto}</p>
          </div>
        </motion.div>

        <div>
          <p className="selo">{selo}</p>
          <h2 id="sobre-titulo" className="titulo titulo-secao m-0 mt-3">
            <span className="block">{tituloBranco}</span>
            <span className="titulo-destaque block">{tituloDestaque}</span>
          </h2>
          <p className="mt-3 max-w-[48ch] text-osso/80">{texto}</p>

          <ul className="m-0 mt-6 grid list-none grid-cols-3 gap-2.5 p-0 sm:gap-3">
            {numeros.map((n) => (
              <li key={n.rotulo}>
                <Numero {...n} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
