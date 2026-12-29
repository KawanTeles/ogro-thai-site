import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { site } from '../data/site';
import { curva, duracao } from '../lib/motion';

/** Aviso de demonstração no lugar do WhatsApp real. */
export function AvisoDemo({ aberto, aoFechar }: { aberto: boolean; aoFechar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduzido = useReducedMotion();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberto && !d.open) d.showModal();
    if (!aberto && d.open) d.close();
  }, [aberto]);

  return (
    <dialog
      ref={ref}
      onClose={aoFechar}
      onClick={(e) => e.target === e.currentTarget && aoFechar()}
      aria-labelledby="aviso-titulo"
      className="m-auto w-[min(26rem,calc(100%-2rem))] bg-transparent p-0 text-osso backdrop:bg-preto/85"
    >
      {aberto && (
        <motion.div
          className="painel p-7 sm:p-9"
          initial={{ opacity: 0, y: reduzido ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duracao.media, ease: curva.entrada }}
        >
          <p className="selo">{site.whatsapp.rotulo}</p>
          <h2 id="aviso-titulo" className="titulo m-0 mt-4 text-3xl leading-tight">
            {site.whatsapp.titulo}
          </h2>
          <p className="mt-3 mb-7 text-osso/75">{site.whatsapp.texto}</p>
          <button type="button" className="botao w-full" onClick={aoFechar}>
            {site.whatsapp.fechar}
          </button>
        </motion.div>
      )}
    </dialog>
  );
}
