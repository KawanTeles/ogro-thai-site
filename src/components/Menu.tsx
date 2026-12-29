import { site } from '../data/site';

interface Props {
  aoAgendar: () => void;
}

function Selo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="h-8 w-8 shrink-0 sm:h-9 sm:w-9">
      <rect x="2" y="2" width="36" height="36" rx="10" fill="none" stroke="var(--color-vermelho)" strokeWidth="2.5" />
      <text x="20" y="27" textAnchor="middle" fontSize="18" className="font-titulo font-black" fill="var(--color-vermelho)">
        O
      </text>
    </svg>
  );
}

/** Cabeçalho fixo: logo, menu central e botão de agendamento em pílula. */
export function Menu({ aoAgendar }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-osso/10 bg-preto/90 backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between gap-4 px-4 sm:px-8 lg:px-14">
        <a href="#inicio" className="flex items-center gap-2.5">
          <Selo />
          <span className="leading-none">
            <span className="titulo block text-lg">{site.nome}</span>
            <span className="block text-[0.6875rem] font-semibold tracking-[0.2em] text-vermelho uppercase">
              {site.modalidade}
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {site.menu.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-semibold text-osso/75 transition-colors duration-(--duracao-rapida) hover:text-osso">
              {item.rotulo}
            </a>
          ))}
        </nav>

        <button type="button" className="botao shrink-0 px-5 text-sm sm:px-7 sm:text-base" onClick={aoAgendar}>
          {site.botaoAgendar}
        </button>
      </div>
    </header>
  );
}
