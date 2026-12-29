import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { CabecalhoSecao } from './CabecalhoSecao';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';

function MapaIlustrativo() {
  return (
    <div className="painel relative aspect-[16/10] overflow-hidden">
      <svg viewBox="0 0 400 250" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <rect width="400" height="250" fill="#15171f" />
        {[40, 110, 180, 250, 320].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="250" stroke="#272a36" strokeWidth="10" />
        ))}
        {[30, 90, 150, 210].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke="#272a36" strokeWidth="10" />
        ))}
        <circle cx="200" cy="125" r="60" fill="none" stroke="var(--color-vermelho)" strokeOpacity="0.3" strokeWidth="2" />
        <circle cx="200" cy="125" r="9" fill="var(--color-vermelho)" />
      </svg>
      <p className="absolute right-2 bottom-2 left-2 m-0 rounded-md bg-preto/80 px-2.5 py-1.5 text-center text-[0.65rem] text-osso/70">
        {site.mapa.avisoIlustrativo}
      </p>
    </div>
  );
}

function Faq() {
  const { lista } = site.faq;
  const [aberta, setAberta] = useState<number | null>(0);

  return (
    <div className="painel divide-y divide-osso/10 overflow-hidden">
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
                className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-5 py-3 text-left text-sm font-semibold sm:text-base"
              >
                {item.pergunta}
                <span aria-hidden="true" className={`shrink-0 text-vermelho transition-transform duration-(--duracao-rapida) ${ativa ? 'rotate-45' : ''}`}>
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
                  <p className="m-0 px-5 pb-4 text-sm text-osso/75">{item.resposta}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function FaqContato() {
  const { rotuloEndereco, rotuloTelefone, rotuloHorario } = site.mapa;

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="scroll-mt-24 px-4 py-12 sm:px-8 lg:px-14 lg:py-20">
      <CabecalhoSecao id="contato-titulo" selo={site.faq.selo} titulo={site.faq.titulo} />

      <div className="mx-auto mt-10 grid max-w-[70rem] items-start gap-8 lg:grid-cols-2">
        <Faq />

        <div>
          <h3 className="titulo m-0 mb-4 text-xl">{site.mapa.titulo}</h3>
          <div className="painel flex flex-col gap-3 p-5">
            <div>
              <p className="m-0 text-xs font-semibold text-osso/55">{rotuloEndereco}</p>
              <p className="m-0 mt-0.5">{site.contato.endereco}</p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-osso/10 pt-3">
              <div>
                <p className="m-0 text-xs font-semibold text-osso/55">{rotuloTelefone}</p>
                <p className="m-0 mt-0.5">{site.contato.telefone}</p>
              </div>
              <div>
                <p className="m-0 text-xs font-semibold text-osso/55">{rotuloHorario}</p>
                {site.contato.horario.map((linha) => (
                  <p key={linha} className="m-0 mt-0.5">
                    {linha}
                  </p>
                ))}
              </div>
            </div>
            <p className="m-0 border-t border-osso/10 pt-3 text-sm text-osso/55">{site.contato.instagram}</p>
          </div>
          <div className="mt-4">
            <MapaIlustrativo />
          </div>
        </div>
      </div>
    </section>
  );
}
