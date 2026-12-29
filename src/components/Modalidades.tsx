import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { PointerEvent } from 'react';
import { CabecalhoSecao } from './CabecalhoSecao';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';
import { Foto } from './Foto';

const container = {
  oculto: {},
  visivel: { transition: { staggerChildren: 0.08 } },
};

const item = {
  oculto: { opacity: 0, y: 20 },
  visivel: { opacity: 1, y: 0, transition: { duration: duracao.media, ease: curva.entrada } },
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
    ry.set(px * 8);
    rx.set(-py * 8);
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
        <Foto {...turma.foto} sizes="(min-width: 1024px) 22vw, 90vw" className="aspect-[16/11] w-full object-cover" />
        <span className="selo absolute top-3 left-3 bg-preto/80 text-[0.65rem]">{turma.etiqueta}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="titulo m-0 text-xl">{turma.nome}</h3>
        <p className="mt-1.5 mb-0 line-clamp-2 text-sm text-osso/75">{turma.descricao}</p>
        <p className="mt-3 mb-4 inline-flex items-center self-start rounded-full border border-osso/15 px-2.5 py-1 text-xs text-osso/70">
          {turma.publico}
        </p>
        <button type="button" onClick={() => aoAgendar(turma.id)} className="botao-contorno mt-auto min-h-11 w-full justify-between px-4 text-sm">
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
    <section id="modalidades" aria-labelledby="modalidades-titulo" className="scroll-mt-24 bg-grafite/40 px-4 py-12 sm:px-8 lg:px-14 lg:py-20">
      <CabecalhoSecao id="modalidades-titulo" selo={selo} titulo={titulo} intro={intro} />

      <motion.div
        initial="oculto"
        whileInView="visivel"
        viewport={{ once: true, amount: 0.15 }}
        variants={container}
        className="mx-auto mt-10 grid max-w-[80rem] gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {lista.map((turma) => (
          <CardModalidade key={turma.id} turma={turma} aoAgendar={aoAgendar} />
        ))}
      </motion.div>
    </section>
  );
}
