import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // O three.js vai em um chunk separado, carregado só quando a cena 3D é pedida.
  build: { chunkSizeWarningLimit: 1000 },
});
