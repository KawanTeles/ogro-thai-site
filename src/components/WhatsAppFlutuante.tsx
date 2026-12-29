import { site } from '../data/site';

/** Botão flutuante que abre o aviso de demonstração no lugar do WhatsApp real. */
export function WhatsAppFlutuante({ aoClicar }: { aoClicar: () => void }) {
  return (
    <button
      type="button"
      onClick={aoClicar}
      aria-label={site.whatsapp.rotuloFlutuante}
      className="botao fixed right-4 bottom-4 z-30 h-14 w-14 rounded-full p-0 shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:right-8 sm:bottom-8"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7">
        <path
          fill="currentColor"
          d="M16 3C9.1 3 3.5 8.6 3.5 15.5c0 2.4.7 4.7 1.9 6.7L3 29l7-2.3c1.9 1.1 4 1.6 6 1.6 6.9 0 12.5-5.6 12.5-12.5S22.9 3 16 3zm0 2c5.8 0 10.5 4.7 10.5 10.5S21.8 26 16 26c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.2 1.4 1.4-4.1-.2-.4c-1.1-1.7-1.7-3.6-1.7-5.7C5.5 9.7 10.2 5 16 5zm-4.6 5.4c-.2 0-.5 0-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.8.5 0 1.6-.6 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.4-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.2-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4z"
        />
      </svg>
    </button>
  );
}
