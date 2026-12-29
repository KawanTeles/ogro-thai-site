interface Props {
  id: string;
  selo: string;
  titulo: string;
  intro?: string;
}

/** Selo, título e um apoio de uma linha, centralizados. Repetido em quase toda seção. */
export function CabecalhoSecao({ id, selo, titulo, intro }: Props) {
  return (
    <div className="mx-auto max-w-[44rem] text-center">
      <p className="selo mx-auto">{selo}</p>
      <h2 id={id} className="titulo titulo-secao m-0 mt-3">
        {titulo}
      </h2>
      {intro && <p className="mx-auto mt-3 max-w-[46ch] text-osso/75">{intro}</p>}
    </div>
  );
}
