import { site } from '../data/site';

interface Props {
  nome: string;
  alt: string;
  sizes: string;
  className?: string;
  /** Ponto da foto que não pode ser cortado (object-position). */
  foco?: string;
}

/** Foto da pasta de imagens, em duas larguras. */
export function Foto({ nome, alt, sizes, className, foco }: Props) {
  const base = `${site.imagens.pasta}/${nome}`;
  return (
    <img
      src={`${base}-800.webp`}
      srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      style={{ objectPosition: foco }}
    />
  );
}
