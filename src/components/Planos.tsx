import { motion } from 'framer-motion';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';

export function Planos({ aoAgendar }: { aoAgendar: (nota: string) => void }) {
  const { selo, titulo, intro, rotuloDestaque, botao, porMes, lista } = site.planos;

  return (
    <section id="planos" aria-labelledby="planos-titulo" className="scroll-mt-24 px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[80rem] text-center">
        <p className="selo mx-auto">{selo}</p>
        <h2 id="planos-titulo" className="titulo m-0 mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)]">
          {titulo}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-osso/75">{intro}</p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[70rem] gap-6 sm:grid-cols-3">
        {lista.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: duracao.lenta, ease: curva.entrada, delay: i * 0.08 }}
            className={`painel flex flex-col p-7 ${p.destaque ? 'border-vermelho/60' : ''}`}
          >
            {p.destaque && <p className="selo mb-4 self-start">{rotuloDestaque}</p>}
            <h3 className="titulo m-0 text-2xl">{p.nome}</h3>
            <p className="mt-2 mb-0 text-osso/70">{p.resumo}</p>
            <p className="m-0 mt-5">
              <span className={`titulo text-4xl ${p.destaque ? 'titulo-destaque' : ''}`}>R$ {p.preco}</span>
              <span className="text-osso/60">{porMes}</span>
            </p>
            <ul className="m-0 mt-6 mb-8 flex-1 list-none space-y-3 p-0">
              {p.inclui.map((linha) => (
                <li key={linha} className="flex items-start gap-2.5 border-t border-osso/10 pt-3 text-sm text-osso/80">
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
              className={p.destaque ? 'botao w-full' : 'botao-contorno w-full'}
            >
              {botao}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
