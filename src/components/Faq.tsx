import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';

export function Faq() {
  const { selo, titulo, lista } = site.faq;
  const [aberta, setAberta] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-titulo" className="scroll-mt-24 px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[46rem]">
        <p className="selo mx-auto">{selo}</p>
        <h2 id="faq-titulo" className="titulo m-0 mt-4 text-center text-[clamp(2.25rem,4.6vw,3.25rem)]">
          {titulo}
        </h2>

        <div className="painel mt-10 divide-y divide-osso/10 overflow-hidden">
          {lista.map((item, i) => {
            const ativa = aberta === i;
            return (
              <div key={item.pergunta}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={ativa}
                    aria-controls={`faq-resposta-${i}`}
                    onClick={() => setAberta(ativa ? null : i)}
                    className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-6 py-4 text-left font-semibold"
                  >
                    {item.pergunta}
                    <span aria-hidden="true" className={`text-vermelho transition-transform duration-(--duracao-rapida) ${ativa ? 'rotate-45' : ''}`}>
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {ativa && (
                    <motion.div
                      id={`faq-resposta-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: duracao.media, ease: curva.entrada }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 px-6 pb-5 text-osso/75">{item.resposta}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
