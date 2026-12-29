import { site } from '../data/site';

function MapaIlustrativo() {
  return (
    <div className="painel relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:h-full">
      <svg viewBox="0 0 400 300" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <rect width="400" height="300" fill="#15171f" />
        {[40, 110, 180, 250, 320].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="300" stroke="#272a36" strokeWidth="10" />
        ))}
        {[40, 110, 180, 250].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke="#272a36" strokeWidth="10" />
        ))}
        <circle cx="200" cy="150" r="70" fill="none" stroke="var(--color-vermelho)" strokeOpacity="0.3" strokeWidth="2" />
        <circle cx="200" cy="150" r="10" fill="var(--color-vermelho)" />
        <path d="M200 112v-22M200 188v22M162 150h-22M238 150h22" stroke="var(--color-vermelho)" strokeWidth="2" opacity="0.6" />
      </svg>
      <p className="absolute right-3 bottom-3 left-3 m-0 rounded-md bg-preto/80 px-3 py-2 text-center text-xs text-osso/70">
        {site.mapa.avisoIlustrativo}
      </p>
    </div>
  );
}

export function Contato() {
  const { selo, titulo, texto, rotuloEndereco, rotuloTelefone, rotuloHorario } = site.mapa;

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="scroll-mt-24 px-4 py-20 sm:px-8 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[80rem] text-center">
        <p className="selo mx-auto">{selo}</p>
        <h2 id="contato-titulo" className="titulo m-0 mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)]">
          {titulo}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-osso/75">{texto}</p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[70rem] gap-6 lg:grid-cols-2">
        <div className="painel flex flex-col gap-5 p-7 sm:p-9">
          <div>
            <p className="m-0 text-sm font-semibold text-osso/55">{rotuloEndereco}</p>
            <p className="m-0 mt-1 text-lg">{site.contato.endereco}</p>
          </div>
          <div className="border-t border-osso/10 pt-5">
            <p className="m-0 text-sm font-semibold text-osso/55">{rotuloTelefone}</p>
            <p className="m-0 mt-1 text-lg">{site.contato.telefone}</p>
          </div>
          <div className="border-t border-osso/10 pt-5">
            <p className="m-0 text-sm font-semibold text-osso/55">{rotuloHorario}</p>
            {site.contato.horario.map((linha) => (
              <p key={linha} className="m-0 mt-1">
                {linha}
              </p>
            ))}
          </div>
          <p className="m-0 border-t border-osso/10 pt-5 text-sm text-osso/55">{site.contato.instagram}</p>
        </div>

        <MapaIlustrativo />
      </div>
    </section>
  );
}
