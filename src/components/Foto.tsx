import { useState } from 'react';
import { site } from '../data/site';

interface Props {
  nome: string;
  alt: string;
  sizes: string;
  className?: string;
  /** Ponto da foto que não pode ser cortado (object-position). */
  foco?: string;
  /** Acima da dobra (abertura): carrega imediatamente, sem lazy. */
  prioridade?: boolean;
}

/** Foto da pasta de imagens, em duas larguras. Fundo escuro e esmaecida até carregar. */
export function Foto({ nome, alt, sizes, className, foco, prioridade }: Props) {
  const [carregada, setCarregada] = useState(false);
  const base = `${site.imagens.pasta}/${nome}`;
  return (
    <img
      src={`${base}-800.webp`}
      srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : undefined}
      decoding="async"
      onLoad={() => setCarregada(true)}
      ref={(el) => {
        if (el?.complete) setCarregada(true);
      }}
      className={`foto-carregando transition-opacity duration-500 ${carregada ? 'opacity-100' : 'opacity-0'} ${className ?? ''}`}
      style={{ objectPosition: foco }}
    />
  );
}
