import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { PointerEvent } from 'react';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';
import { Foto } from './Foto';

const container = {
  oculto: {},
  visivel: { transition: { staggerChildren: 0.12 } },
};

const item = {
  oculto: { opacity: 0, y: 28 },
  visivel: { opacity: 1, y: 0, transition: { duration: duracao.lenta, ease: curva.entrada } },
};

interface Props {
  turma: (typeof site.modalidades.lista)[number];
  aoAgendar: (turmaId: string) => void;
}

function CardModalidade({ turma, aoAgendar }: Props) {
  const reduzido = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rxSuave = useSpring(rx, { stiffness: 220, damping: 20 });
  const rySuave = useSpring(ry, { stiffness: 220, damping: 20 });

  const mover = (ev: PointerEvent<HTMLDivElement>) => {
    if (reduzido || ev.pointerType !== 'mouse') return;
    const caixa = ev.currentTarget.getBoundingClientRect();
    const px = (ev.clientX - caixa.left) / caixa.width - 0.5;
    const py = (ev.clientY - caixa.top) / caixa.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 10);
  };

  const sair = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      variants={item}
      onPointerMove={mover}
      onPointerLeave={sair}
      style={{ rotateX: rxSuave, rotateY: rySuave, transformPerspective: 900 }}
      className="painel flex h-full flex-col overflow-hidden"
    >
      <div className="relative">
        <Foto
          {...turma.foto}
          sizes="(min-width: 1024px) 30vw, 90vw"
          className="aspect-[4/3] w-full object-cover"
        />
        <span className="selo absolute top-4 left-4 bg-preto/80">{turma.etiqueta}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="titulo m-0 text-2xl">{turma.nome}</h3>
        <p className="mt-2 mb-0 text-osso/75">{turma.descricao}</p>
        <p className="mt-4 mb-6 inline-flex items-center gap-2 self-start rounded-full border border-osso/15 px-3 py-1.5 text-sm text-osso/70">
          {turma.publico}
        </p>
        <button
          type="button"
          onClick={() => aoAgendar(turma.id)}
          className="botao-contorno mt-auto w-full justify-between"
        >
          {site.modalidades.botao}
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </motion.div>
  );
}

export function Modalidades({ aoAgendar }: { aoAgendar: (turmaId: string) => void }) {
  const { selo, titulo, intro, lista } = site.modalidades;

  return (
    <section id="modalidades" aria-labelledby="modalidades-titulo" className="scroll-mt-24 bg-grafite/40 px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[80rem] text-center">
        <p className="selo mx-auto">{selo}</p>
        <h2 id="modalidades-titulo" className="titulo m-0 mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)]">
          {titulo}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-osso/75">{intro}</p>
      </div>

      <motion.div
        initial="oculto"
        whileInView="visivel"
        viewport={{ once: true, amount: 0.15 }}
        variants={container}
        className="mx-auto mt-12 grid max-w-[80rem] gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:[&>*:nth-child(4)]:col-start-2"
      >
        {lista.map((turma) => (
          <CardModalidade key={turma.id} turma={turma} aoAgendar={aoAgendar} />
        ))}
      </motion.div>
    </section>
  );
}
