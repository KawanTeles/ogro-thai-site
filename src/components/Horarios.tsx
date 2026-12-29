import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { CabecalhoSecao } from './CabecalhoSecao';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';

const turmasPorId = Object.fromEntries(site.modalidades.lista.map((t) => [t.id, t]));

function diaDeHoje() {
  // getDay: 0 = domingo. A academia não abre domingo, então cai em segunda.
  const ids = ['sab', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  return ids[new Date().getDay()];
}

export function Horarios({ aoAgendar }: { aoAgendar: (turmaId: string, nota: string) => void }) {
  const { selo, titulo, intro, rotuloDia, botao, dias, grade } = site.horarios;
  const [diaAtivo, setDiaAtivo] = useState(diaDeHoje);

  const slots = useMemo(
    () => grade.filter((g) => g.dia === diaAtivo).sort((a, b) => a.hora.localeCompare(b.hora)),
    [grade, diaAtivo],
  );
  const nomeDia = dias.find((d) => d.id === diaAtivo)?.nome ?? '';

  return (
    <section id="horarios" aria-labelledby="horarios-titulo" className="scroll-mt-24 px-4 py-12 sm:px-8 lg:px-14 lg:py-20">
      <CabecalhoSecao id="horarios-titulo" selo={selo} titulo={titulo} intro={intro} />

      <div role="tablist" aria-label={rotuloDia} className="mx-auto mt-8 flex max-w-[40rem] justify-between gap-1.5 sm:gap-2">
        {dias.map((d) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={diaAtivo === d.id}
            onClick={() => setDiaAtivo(d.id)}
            className={`min-h-11 flex-1 cursor-pointer rounded-full border px-1 text-xs font-semibold transition-colors duration-(--duracao-rapida) sm:text-sm ${
              diaAtivo === d.id
                ? 'border-transparent bg-vermelho text-[#1a1203]'
                : 'border-osso/15 bg-transparent text-osso/70 hover:text-osso'
            }`}
          >
            {d.nome.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="painel mx-auto mt-6 max-w-[40rem] divide-y divide-osso/10 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={diaAtivo}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duracao.media, ease: curva.entrada }}
          >
            {slots.map((s) => {
              const turma = turmasPorId[s.turma];
              return (
                <div key={`${s.hora}-${s.turma}`} className="flex items-center justify-between gap-3 px-5 py-3">
                  <p className="m-0 font-semibold">{turma.nome}</p>
                  <div className="flex items-center gap-3">
                    <span className="tabular-nums text-vermelho">{s.hora}</span>
                    <button
                      type="button"
                      onClick={() => aoAgendar(s.turma, `${turma.nome}, ${nomeDia} às ${s.hora}`)}
                      className="botao-contorno min-h-9 px-3 text-xs"
                    >
                      {botao}
                    </button>
                  </div>
                </div>
              );
            })}
            {slots.length === 0 && <p className="px-5 py-8 text-center text-osso/60">Sem aulas nesse dia.</p>}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
