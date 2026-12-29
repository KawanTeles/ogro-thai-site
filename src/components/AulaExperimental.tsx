import { AnimatePresence, motion } from 'framer-motion';
import { type FormEvent, useState } from 'react';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';
import type { Escolha } from '../lib/escolha';

type Status = 'ocioso' | 'enviando' | 'sucesso' | 'erro';

const campoClasse =
  'min-h-12 w-full rounded-lg border border-osso/15 bg-preto/40 px-4 text-osso placeholder:text-osso/40 focus-visible:border-vermelho';

export function AulaExperimental({ escolha }: { escolha: Escolha }) {
  const { selo, titulo, texto, escolhaFeita, campos, opcoesHorario, semPreferencia, botao, enviando, sucesso, erro, validacao } =
    site.aulaExperimental;
  const turmas = site.modalidades.lista;

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [turmaManual, setTurmaManual] = useState<string | null>(null);
  const [horario, setHorario] = useState('');
  const [erros, setErros] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('ocioso');
  const turma = turmaManual ?? escolha.turmaId ?? '';

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const novosErros: Record<string, string> = {};
    if (nome.trim().length < 2) novosErros.nome = validacao.nome;
    if (telefone.replace(/\D/g, '').length < 8) novosErros.telefone = validacao.telefone;
    if (!turma) novosErros.turma = validacao.turma;
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    setStatus('enviando');
    window.setTimeout(() => {
      setStatus(Math.random() < 0.85 ? 'sucesso' : 'erro');
    }, 900);
  };

  return (
    <section
      id="aula-experimental"
      aria-labelledby="aula-experimental-titulo"
      className="scroll-mt-24 px-4 py-20 sm:px-8 lg:px-14 lg:py-28"
    >
      <div className="painel mx-auto max-w-[46rem] border-t-4 border-t-vermelho p-7 sm:p-10">
        <p className="selo mx-auto">{selo}</p>
        <h2 id="aula-experimental-titulo" className="titulo m-0 mt-5 text-center text-[clamp(2rem,4.4vw,3rem)]">
          {titulo}
        </h2>
        <p className="mx-auto mt-3 max-w-[40ch] text-center text-osso/75">{texto}</p>

        {escolha.nota && status === 'ocioso' && (
          <p className="mt-6 rounded-lg border border-vermelho/30 bg-vermelho/10 px-4 py-3 text-center text-sm">
            {escolhaFeita} <strong>{escolha.nota}</strong>
          </p>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {status === 'sucesso' ? (
            <motion.div
              key="sucesso"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duracao.media, ease: curva.entrada }}
              className="mt-8 rounded-lg border border-osso/15 bg-preto/40 p-6 text-center"
            >
              <h3 className="titulo m-0 text-xl">{sucesso.titulo}</h3>
              <p className="mt-2 mb-0 text-osso/75">{sucesso.texto}</p>
            </motion.div>
          ) : status === 'erro' ? (
            <motion.div
              key="erro"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duracao.media, ease: curva.entrada }}
              className="mt-8 rounded-lg border border-vermelho/40 bg-vermelho/10 p-6 text-center"
            >
              <h3 className="titulo m-0 text-xl">{erro.titulo}</h3>
              <p className="mt-2 mb-5 text-osso/75">{erro.texto}</p>
              <button type="button" className="botao" onClick={() => setStatus('ocioso')}>
                {erro.botao}
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duracao.media, ease: curva.entrada }}
              noValidate
              onSubmit={enviar}
              className="mt-8 grid gap-5 sm:grid-cols-2"
            >
              <div className="sm:col-span-1">
                <label htmlFor="campo-nome" className="mb-1.5 block text-sm font-semibold text-osso/75">
                  {campos.nome}
                </label>
                <input
                  id="campo-nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  aria-invalid={Boolean(erros.nome)}
                  aria-describedby={erros.nome ? 'erro-nome' : undefined}
                  className={campoClasse}
                />
                {erros.nome && (
                  <p id="erro-nome" className="mt-1.5 text-sm text-vermelho">
                    {erros.nome}
                  </p>
                )}
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="campo-telefone" className="mb-1.5 block text-sm font-semibold text-osso/75">
                  {campos.telefone}
                </label>
                <input
                  id="campo-telefone"
                  type="tel"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  placeholder="(00) 00000-0000"
                  aria-invalid={Boolean(erros.telefone)}
                  aria-describedby={erros.telefone ? 'erro-telefone' : undefined}
                  className={campoClasse}
                />
                {erros.telefone && (
                  <p id="erro-telefone" className="mt-1.5 text-sm text-vermelho">
                    {erros.telefone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="campo-turma" className="mb-1.5 block text-sm font-semibold text-osso/75">
                  {campos.turma}
                </label>
                <select
                  id="campo-turma"
                  value={turma}
                  onChange={(e) => setTurmaManual(e.target.value)}
                  aria-invalid={Boolean(erros.turma)}
                  aria-describedby={erros.turma ? 'erro-turma' : undefined}
                  className={campoClasse}
                >
                  <option value="">Escolher</option>
                  {turmas.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nome}
                    </option>
                  ))}
                </select>
                {erros.turma && (
                  <p id="erro-turma" className="mt-1.5 text-sm text-vermelho">
                    {erros.turma}
                  </p>
                )}
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="campo-horario" className="mb-1.5 block text-sm font-semibold text-osso/75">
                  {campos.horario}
                </label>
                <select
                  id="campo-horario"
                  value={horario}
                  onChange={(e) => setHorario(e.target.value)}
                  className={campoClasse}
                >
                  <option value="">{semPreferencia}</option>
                  {opcoesHorario.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" disabled={status === 'enviando'} className="botao mt-2 w-full sm:col-span-2">
                {status === 'enviando' ? enviando : botao}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
