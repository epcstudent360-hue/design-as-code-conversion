import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every link relative, so the built site works from any folder on Hostinger.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 0 },
});
