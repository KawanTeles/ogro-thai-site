import { motion } from 'framer-motion';
import { CabecalhoSecao } from './CabecalhoSecao';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';

export function Planos({ aoAgendar }: { aoAgendar: (nota: string) => void }) {
  const { selo, titulo, intro, rotuloDestaque, botao, porMes, lista } = site.planos;

  return (
    <section id="planos" aria-labelledby="planos-titulo" className="scroll-mt-24 px-4 py-12 sm:px-8 lg:px-14 lg:py-20">
      <CabecalhoSecao id="planos-titulo" selo={selo} titulo={titulo} intro={intro} />

      <div className="mx-auto mt-10 grid max-w-[64rem] items-stretch gap-5 sm:grid-cols-3">
        {lista.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: duracao.media, ease: curva.entrada, delay: i * 0.06 }}
            className={`painel flex flex-col p-5 ${p.destaque ? 'border-vermelho/60' : ''}`}
          >
            {p.destaque && <p className="selo mb-3 self-start text-[0.65rem]">{rotuloDestaque}</p>}
            <h3 className="titulo m-0 text-xl">{p.nome}</h3>
            <p className="mt-1 mb-0 text-sm text-osso/70">{p.resumo}</p>
            <p className="m-0 mt-3">
              <span className={`titulo text-3xl ${p.destaque ? 'titulo-destaque' : ''}`}>R$ {p.preco}</span>
              <span className="text-sm text-osso/60">{porMes}</span>
            </p>
            <ul className="m-0 mt-4 mb-5 flex-1 list-none space-y-2 p-0">
              {p.inclui.map((linha) => (
                <li key={linha} className="flex items-start gap-2 border-t border-osso/10 pt-2 text-sm text-osso/80">
                  <span aria-hidden="true" className="text-vermelho">
                    &#10003;
                  </span>
                  {linha}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => aoAgendar(`Plano ${p.nome}`)}
              className={`min-h-11 text-sm ${p.destaque ? 'botao w-full' : 'botao-contorno w-full'}`}
            >
              {botao}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
