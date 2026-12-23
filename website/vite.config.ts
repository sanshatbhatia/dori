import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {model} from './model';

// The marketing site is its own build, so the app's build and deploy stay as they are.
// It uses the app's real mannequin; relative paths let it be hosted in any folder.
export default defineConfig({
  root: __dirname,
  base: './',
  publicDir: path.resolve(__dirname, '../public'),
  plugins: [
    react(),
    model(),
    {
      name: 'relative-studio-assets',
      enforce: 'pre',
      transform: (code, id) => (/src\/(data|components)\//.test(id) ? code.replace(/(['"`])\/assets\//g, '$1./assets/') : null),
    },
  ],
  build: {outDir: path.resolve(__dirname, '../build/website'), emptyOutDir: true},
});
