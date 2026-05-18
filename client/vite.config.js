import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    port: 5173,
    host: '127.0.0.1', // Binds directly to 127.0.0.1 for perfect correspondence with CORS 'http://localhost:5173'
  },
});
