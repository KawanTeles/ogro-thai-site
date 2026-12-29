import { useRef, useState } from 'react';
import { site } from '../data/site';
import { Foto } from './Foto';

export function Estrutura() {
  const { selo, titulo, intro, fotos } = site.estrutura;
  const trilha = useRef<HTMLDivElement>(null);
  const arrastando = useRef(false);
  const inicio = useRef({ x: 0, scroll: 0 });
  const [atual, setAtual] = useState(0);

  const aoApontar = (clientX: number) => {
    arrastando.current = true;
    inicio.current = { x: clientX, scroll: trilha.current?.scrollLeft ?? 0 };
  };

  const aoMover = (clientX: number) => {
    if (!arrastando.current || !trilha.current) return;
    trilha.current.scrollLeft = inicio.current.scroll - (clientX - inicio.current.x);
  };

  const sincronizarIndice = () => {
    const el = trilha.current;
    if (!el) return;
    const largura = el.children[0]?.clientWidth || 1;
    setAtual(Math.round(el.scrollLeft / (largura + 16)));
  };

  const irPara = (i: number) => {
    const el = trilha.current;
    const alvo = el?.children[i] as HTMLElement | undefined;
    if (!el || !alvo) return;
    el.scrollTo({ left: alvo.offsetLeft - (el.clientWidth - alvo.clientWidth) / 2, behavior: 'smooth' });
  };

  return (
    <section id="estrutura" aria-labelledby="estrutura-titulo" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-[80rem] px-4 text-center sm:px-8 lg:px-14">
        <p className="selo mx-auto">{selo}</p>
        <h2 id="estrutura-titulo" className="titulo m-0 mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)]">
          {titulo}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-osso/75">{intro}</p>
      </div>

      <div
        ref={trilha}
        onScroll={sincronizarIndice}
        onPointerDown={(e) => aoApontar(e.clientX)}
        onPointerMove={(e) => aoMover(e.clientX)}
        onPointerUp={() => (arrastando.current = false)}
        onPointerLeave={() => (arrastando.current = false)}
        className="mt-12 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-[10vw] pb-4 active:cursor-grabbing [scrollbar-width:none] sm:px-[18vw] [&::-webkit-scrollbar]:hidden"
      >
        {fotos.map((f) => (
          <div key={f.nome} className="painel relative w-[78vw] shrink-0 snap-center overflow-hidden sm:w-[52vw] lg:w-[40vw]">
            <Foto nome={f.nome} alt={f.alt} sizes="60vw" className="aspect-[4/3] w-full object-cover" />
            <p className="pointer-events-none absolute right-4 bottom-4 left-4 m-0 rounded-xl bg-preto/80 px-4 py-2.5 text-sm font-semibold">
              {f.legenda}
            </p>
          </div>
        ))}
      </div>

      <div role="tablist" aria-label="Fotos da estrutura" className="mt-6 flex justify-center gap-2">
        {fotos.map((f, i) => (
          <button
            key={f.nome}
            type="button"
            role="tab"
            aria-selected={atual === i}
            aria-label={`Ir para a foto ${i + 1}`}
            onClick={() => irPara(i)}
            className={`h-2.5 w-2.5 cursor-pointer rounded-full border-0 transition-colors duration-(--duracao-rapida) ${atual === i ? 'bg-vermelho' : 'bg-osso/25'}`}
          />
        ))}
      </div>
    </section>
  );
}
