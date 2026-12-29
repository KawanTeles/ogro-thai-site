import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';
import { type Arma, FiguraLutador } from './FiguraLutador';
import { LuvaGiro } from './LuvaGiro';

export function OitoArmas() {
  const [ativa, setAtiva] = useState<Arma>('punhos');
  const { selo, titulo, intro, armas } = site.golpes;
  const atual = armas.find((a) => a.id === ativa) ?? armas[0];
  const secao = useRef<HTMLElement>(null);
  const reduzido = useReducedMotion() ?? false;

  return (
    <section
      id="golpes"
      ref={secao}
      aria-labelledby="golpes-titulo"
      className="scroll-mt-24 bg-grafite/40 px-4 py-20 sm:px-8 lg:px-14 lg:py-28"
    >
      <div className="mx-auto flex max-w-[80rem] items-start justify-between gap-6">
        <div>
          <p className="selo">{selo}</p>
          <h2 id="golpes-titulo" className="titulo m-0 mt-4 max-w-[10ch] text-[clamp(2.25rem,4.6vw,3.5rem)]">
            {titulo}
          </h2>
          <p className="mt-4 mb-0 max-w-[46ch] text-osso/75">{intro}</p>
        </div>
        <div className="hidden h-36 w-36 shrink-0 lg:block">
          <LuvaGiro alvo={secao} movimentoReduzido={reduzido} />
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-[80rem] gap-x-10 gap-y-6 lg:mt-16 lg:grid-cols-[1fr_1.1fr_1fr] lg:items-center">
        <div role="group" aria-label="Escolha a arma" className="flex justify-between border-b border-osso/15 lg:flex-col lg:border-b-0">
          {armas.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={a.id === ativa}
              onClick={() => setAtiva(a.id)}
              className="min-h-12 cursor-pointer bg-transparent px-0 text-[clamp(1rem,4vw,1.25rem)] font-semibold text-osso/60 transition-colors duration-(--duracao-rapida) hover:text-osso aria-pressed:text-osso aria-pressed:underline aria-pressed:decoration-vermelho aria-pressed:decoration-4 aria-pressed:underline-offset-8 lg:border-b lg:border-osso/15 lg:py-5 lg:text-left lg:text-2xl"
            >
              {a.parte}
            </button>
          ))}
        </div>

        <div className="h-[min(56svh,26rem)] lg:h-[32rem]">
          <FiguraLutador ativa={ativa} aoEscolher={setAtiva} />
        </div>

        <div aria-live="polite" className="min-h-[15rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={atual.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: duracao.media, ease: curva.entrada } }}
              exit={{ opacity: 0, transition: { duration: duracao.rapida, ease: curva.saida } }}
            >
              <h3 className="titulo m-0 text-4xl leading-[0.95] lg:text-5xl">{atual.golpe}</h3>
              <p className="mt-2 mb-4 font-semibold text-vermelho">
                Em tailandês, <span lang="th-Latn">{atual.nomeTailandes}</span>
              </p>
              <p className="m-0 max-w-[40ch] text-osso/80">{atual.texto}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
