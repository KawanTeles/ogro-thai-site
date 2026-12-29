import { motion, useReducedMotion } from 'framer-motion';
import { useCallback, useState } from 'react';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';
import { AreaSaco } from './AreaSaco';
import { Foto } from './Foto';

const variantesContainer = {
  oculto: {},
  visivel: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const variantesLinha = {
  oculto: { opacity: 0, y: 24 },
  visivel: { opacity: 1, y: 0, transition: { duration: duracao.lenta, ease: curva.entrada } },
};

interface Props {
  aoAgendar: () => void;
}

export function Abertura({ aoAgendar }: Props) {
  const [golpe, setGolpe] = useState(0);
  const [interativo, setInterativo] = useState(false);
  const aoMudar = useCallback((v: boolean) => setInterativo(v), []);
  const reduzido = useReducedMotion();

  return (
    <section id="inicio" aria-labelledby="titulo-principal" className="relative isolate scroll-mt-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Foto
          nome="hero"
          alt=""
          sizes="100vw"
          className="h-full w-full object-cover"
          foco="50% 20%"
        />
        <div className="absolute inset-0 bg-preto/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-preto via-preto/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-preto/80 via-preto/20 to-transparent lg:to-preto/10" />
      </div>

      <div className="mx-auto grid max-w-[90rem] gap-12 px-4 pt-14 pb-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-14 lg:py-28">
        <motion.div
          initial={reduzido ? false : 'oculto'}
          animate="visivel"
          variants={variantesContainer}
        >
          <motion.p variants={variantesLinha} className="selo">
            {site.abertura.selo}
          </motion.p>

          <h1 id="titulo-principal" className="titulo m-0 mt-5 text-[clamp(2.5rem,6.2vw,4.2rem)]">
            {site.abertura.linhas.map((linha, i) => (
              <motion.span
                key={i}
                variants={variantesLinha}
                className={`block ${linha.destaque ? 'titulo-destaque' : ''}`}
              >
                {linha.texto}
              </motion.span>
            ))}
          </h1>

          <motion.p variants={variantesLinha} className="mt-6 max-w-[38ch] text-lg text-osso/80">
            {site.abertura.texto}
          </motion.p>

          <motion.div variants={variantesLinha} className="mt-8 flex flex-wrap items-center gap-6">
            <button type="button" className="botao" onClick={aoAgendar}>
              {site.botaoAgendar}
            </button>
            {interativo && (
              <button
                type="button"
                className="link bg-transparent font-semibold"
                onClick={() => setGolpe((g) => g + 1)}
                aria-describedby="dica-saco"
              >
                {site.abertura.botaoSaco}
              </button>
            )}
            <span id="dica-saco" className="sr-only">
              {site.abertura.dicaSaco}
            </span>
          </motion.div>
        </motion.div>

        <div className="relative h-[22rem] sm:h-[28rem] lg:h-[32rem]">
          <AreaSaco golpe={golpe} aoMudarDisponibilidade={aoMudar} />
        </div>
      </div>
    </section>
  );
}
