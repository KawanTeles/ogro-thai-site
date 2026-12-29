import { motion } from 'framer-motion';
import { CabecalhoSecao } from './CabecalhoSecao';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';
import { Foto } from './Foto';

export function Professores() {
  const { selo, titulo, intro, professores } = site.equipe;

  return (
    <section id="professores" aria-labelledby="professores-titulo" className="scroll-mt-24 bg-grafite/40 px-4 py-12 sm:px-8 lg:px-14 lg:py-20">
      <CabecalhoSecao id="professores-titulo" selo={selo} titulo={titulo} intro={intro} />

      <div className="mx-auto mt-10 grid max-w-[64rem] gap-5 sm:grid-cols-3">
        {professores.map((p, i) => (
          <motion.div
            key={p.nome}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: duracao.media, ease: curva.entrada, delay: i * 0.06 }}
            className="painel flex items-center gap-4 overflow-hidden p-4 sm:flex-col sm:items-stretch sm:p-0 sm:text-center"
          >
            <Foto
              {...p.foto}
              sizes="(min-width: 1024px) 20vw, 30vw"
              className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-auto sm:w-full sm:rounded-none sm:aspect-[4/3]"
            />
            <div className="sm:p-5">
              <h3 className="titulo m-0 text-lg">{p.nome}</h3>
              <p className="mt-1 mb-0 text-xs font-semibold text-vermelho sm:mb-2">{p.funcao}</p>
              <p className="m-0 hidden text-sm text-osso/75 sm:block">{p.bio}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
