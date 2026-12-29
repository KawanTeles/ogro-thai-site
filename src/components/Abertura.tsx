import { motion, useReducedMotion } from 'framer-motion';
import { useCallback, useState } from 'react';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';
import { AreaSaco } from './AreaSaco';
import { Foto } from './Foto';

const variantesContainer = {
  oculto: {},
  visivel: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const variantesLinha = {
  oculto: { opacity: 0, y: 18 },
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
    <section
      id="inicio"
      aria-labelledby="titulo-principal"
      className="relative isolate flex min-h-[26rem] scroll-mt-24 flex-col overflow-hidden lg:min-h-0"
    >
      <div className="absolute inset-0 -z-10">
        <Foto nome="hero" alt="" sizes="100vw" className="h-full w-full object-cover" foco="50% 20%" prioridade />
        <div className="absolute inset-0 bg-preto/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-preto via-preto/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-preto/85 via-preto/35 to-transparent lg:to-preto/10" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[90rem] flex-1 gap-8 px-4 py-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10 lg:px-14 lg:py-8">
        <motion.div initial={reduzido ? false : 'oculto'} animate="visivel" variants={variantesContainer} className="relative z-10">
          <motion.p variants={variantesLinha} className="selo">
            {site.abertura.selo}
          </motion.p>

          <h1 id="titulo-principal" className="titulo m-0 mt-4 text-[clamp(2.25rem,1.5rem+4vw,4rem)]">
            {site.abertura.linhas.map((linha, i) => (
              <motion.span key={i} variants={variantesLinha} className={`block ${linha.destaque ? 'titulo-destaque' : ''}`}>
                {linha.texto}
              </motion.span>
            ))}
          </h1>

          <motion.p variants={variantesLinha} className="mt-4 max-w-[36ch] text-lg text-osso/85">
            {site.abertura.texto}
          </motion.p>

          <motion.div variants={variantesLinha} className="mt-5 flex flex-wrap items-center gap-6">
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

        <div className="absolute inset-0 -z-10 lg:static lg:z-0 lg:order-last lg:h-[68svh] lg:max-h-[40rem] lg:min-h-[20rem]">
          <AreaSaco golpe={golpe} aoMudarDisponibilidade={aoMudar} />
        </div>
      </div>
    </section>
  );
}
