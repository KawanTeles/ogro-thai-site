import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';

const turmasPorId = Object.fromEntries(site.modalidades.lista.map((t) => [t.id, t]));

function agruparGrade() {
  const grupos = new Map<string, { turma: string; hora: string; dias: string[] }>();
  for (const slot of site.horarios.grade) {
    const chave = `${slot.turma}|${slot.hora}`;
    const existente = grupos.get(chave);
    if (existente) existente.dias.push(slot.dia);
    else grupos.set(chave, { turma: slot.turma, hora: slot.hora, dias: [slot.dia] });
  }
  return [...grupos.values()].sort((a, b) => a.hora.localeCompare(b.hora));
}

const GRUPOS = agruparGrade();

function Filtro({
  rotulo,
  valor,
  opcoes,
  aoMudar,
}: {
  rotulo: string;
  valor: string;
  opcoes: { id: string; nome: string }[];
  aoMudar: (id: string) => void;
}) {
  return (
    <div role="group" aria-label={rotulo} className="flex flex-wrap gap-2">
      {opcoes.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={valor === o.id}
          onClick={() => aoMudar(o.id)}
          className={`min-h-10 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors duration-(--duracao-rapida) ${
            valor === o.id
              ? 'border-transparent bg-vermelho text-[#1a1203]'
              : 'border-osso/15 bg-transparent text-osso/70 hover:text-osso'
          }`}
        >
          {o.nome}
        </button>
      ))}
    </div>
  );
}

export function Horarios({ aoAgendar }: { aoAgendar: (turmaId: string, nota: string) => void }) {
  const { selo, titulo, intro, rotuloDia, rotuloTurma, todos, botao, dias } = site.horarios;
  const [filtroDia, setFiltroDia] = useState('todos');
  const [filtroTurma, setFiltroTurma] = useState('todos');

  const opcoesDia = useMemo(() => [{ id: 'todos', nome: todos }, ...dias], [dias, todos]);
  const opcoesTurma = useMemo(
    () => [{ id: 'todos', nome: todos }, ...site.modalidades.lista.map((t) => ({ id: t.id, nome: t.nome }))],
    [todos],
  );

  const visiveis = GRUPOS.filter(
    (g) => (filtroTurma === 'todos' || g.turma === filtroTurma) && (filtroDia === 'todos' || g.dias.includes(filtroDia)),
  );

  const nomesDias = (ids: string[]) => ids.map((id) => dias.find((d) => d.id === id)?.nome.slice(0, 3)).join(', ');

  return (
    <section id="horarios" aria-labelledby="horarios-titulo" className="scroll-mt-24 px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[70rem] text-center">
        <p className="selo mx-auto">{selo}</p>
        <h2 id="horarios-titulo" className="titulo m-0 mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)]">
          {titulo}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-osso/75">{intro}</p>
      </div>

      <div className="mx-auto mt-10 flex max-w-[70rem] flex-col items-center gap-4">
        <Filtro rotulo={rotuloTurma} valor={filtroTurma} opcoes={opcoesTurma} aoMudar={setFiltroTurma} />
        <Filtro rotulo={rotuloDia} valor={filtroDia} opcoes={opcoesDia} aoMudar={setFiltroDia} />
      </div>

      <div className="painel mx-auto mt-10 max-w-[70rem] divide-y divide-osso/10 overflow-hidden">
        <AnimatePresence initial={false}>
          {visiveis.map((g) => {
            const turma = turmasPorId[g.turma];
            return (
              <motion.div
                key={`${g.turma}-${g.hora}`}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duracao.media, ease: curva.entrada }}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7"
              >
                <div>
                  <p className="m-0 font-semibold">
                    {turma.nome} <span className="font-normal text-osso/55">— {nomesDias(g.dias)}</span>
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="tabular-nums text-vermelho">{g.hora}</span>
                  <button
                    type="button"
                    onClick={() => aoAgendar(g.turma, `${turma.nome}, ${nomesDias(g.dias)} às ${g.hora}`)}
                    className="botao-contorno min-h-10 px-4 text-sm"
                  >
                    {botao}
                  </button>
                </div>
              </motion.div>
            );
          })}
          {visiveis.length === 0 && (
            <p className="px-7 py-10 text-center text-osso/60">Nenhum horário com esse filtro.</p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
