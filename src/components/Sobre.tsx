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
    <div className="painel px-6 py-5">
      <span className="titulo block text-4xl tabular-nums sm:text-5xl">
        <span className="sr-only">{valor}</span>
        <span ref={ref} aria-hidden="true">
          {valor}
        </span>
      </span>
      <span className="mt-1 block text-sm text-osso/65">{rotulo}</span>
    </div>
  );
}

export function Sobre() {
  const { selo, tituloBranco, tituloDestaque, texto, numeros, foto, legenda } = site.sobre;

  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="scroll-mt-24 px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <div className="mx-auto grid max-w-[80rem] gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: duracao.lenta, ease: curva.entrada }}
          className="relative"
        >
          <div className="painel relative overflow-hidden">
            <Foto {...foto} sizes="(min-width: 1024px) 38vw, 90vw" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="painel absolute -bottom-5 left-5 max-w-[16rem] bg-preto/95 px-5 py-4 shadow-[0_12px_30px_rgba(0,0,0,0.5)]">
            <p className="m-0 font-semibold">{legenda.titulo}</p>
            <p className="m-0 text-sm text-osso/65">{legenda.texto}</p>
          </div>
        </motion.div>

        <div>
          <p className="selo">{selo}</p>
          <h2 id="sobre-titulo" className="titulo m-0 mt-4 text-[clamp(2.25rem,4.4vw,3.25rem)]">
            <span className="block">{tituloBranco}</span>
            <span className="titulo-destaque block">{tituloDestaque}</span>
          </h2>
          <p className="mt-5 max-w-[52ch] text-osso/80">{texto}</p>

          <ul className="m-0 mt-8 grid list-none grid-cols-3 gap-3 p-0 sm:gap-4">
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
