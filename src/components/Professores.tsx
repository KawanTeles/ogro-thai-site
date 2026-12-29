import { motion } from 'framer-motion';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';
import { Foto } from './Foto';

export function Professores() {
  const { selo, titulo, intro, professores } = site.equipe;

  return (
    <section id="professores" aria-labelledby="professores-titulo" className="scroll-mt-24 bg-grafite/40 px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[80rem] text-center">
        <p className="selo mx-auto">{selo}</p>
        <h2 id="professores-titulo" className="titulo m-0 mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)]">
          {titulo}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-osso/75">{intro}</p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[80rem] gap-6 sm:grid-cols-3">
        {professores.map((p, i) => (
          <motion.div
            key={p.nome}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: duracao.lenta, ease: curva.entrada, delay: i * 0.08 }}
            className="painel overflow-hidden"
          >
            <Foto {...p.foto} sizes="(min-width: 1024px) 26vw, 90vw" className="aspect-[3/4] w-full object-cover" />
            <div className="p-6">
              <h3 className="titulo m-0 text-xl">{p.nome}</h3>
              <p className="mt-1 mb-3 text-sm font-semibold text-vermelho">{p.funcao}</p>
              <p className="m-0 text-osso/75">{p.bio}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
