import { useState } from 'react';
import { Abertura } from './components/Abertura';
import { AulaExperimental } from './components/AulaExperimental';
import { AvisoDemo } from './components/AvisoDemo';
import { Contato } from './components/Contato';
import { Estrutura } from './components/Estrutura';
import { Faq } from './components/Faq';
import { Horarios } from './components/Horarios';
import { Menu } from './components/Menu';
import { Modalidades } from './components/Modalidades';
import { OitoArmas } from './components/OitoArmas';
import { Planos } from './components/Planos';
import { Professores } from './components/Professores';
import { Sobre } from './components/Sobre';
import { WhatsAppFlutuante } from './components/WhatsAppFlutuante';
import { site } from './data/site';
import type { Escolha } from './lib/escolha';

const turmasPorId = Object.fromEntries(site.modalidades.lista.map((t) => [t.id, t.nome]));

export default function App() {
  const [whatsapp, setWhatsapp] = useState(false);
  const [escolha, setEscolha] = useState<Escolha>({});

  const irParaFormulario = (nova: Escolha) => {
    setEscolha(nova);
    document.getElementById('aula-experimental')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <p className="m-0 flex h-9 items-center justify-center bg-grafite px-2 text-center text-[0.75rem] whitespace-nowrap text-osso/85 sm:text-[0.8125rem]">
        {site.avisoDemo}
      </p>
      <Menu aoAgendar={() => irParaFormulario({})} />
      <main>
        <Abertura aoAgendar={() => irParaFormulario({})} />
        <Sobre />
        <Modalidades aoAgendar={(turmaId) => irParaFormulario({ turmaId, nota: turmasPorId[turmaId] })} />
        <OitoArmas />
        <Horarios aoAgendar={(turmaId, nota) => irParaFormulario({ turmaId, nota })} />
        <Professores />
        <Estrutura />
        <Planos aoAgendar={(nota) => irParaFormulario({ nota })} />
        <AulaExperimental escolha={escolha} />
        <Faq />
        <Contato />
      </main>
      <footer className="border-t border-osso/10 px-4 py-10 text-sm text-osso/60 sm:px-8 lg:px-14">
        <p className="m-0">
          {site.nome} {site.modalidade}. {site.rodape.texto}
        </p>
      </footer>
      <WhatsAppFlutuante aoClicar={() => setWhatsapp(true)} />
      <AvisoDemo aberto={whatsapp} aoFechar={() => setWhatsapp(false)} />
    </div>
  );
}
