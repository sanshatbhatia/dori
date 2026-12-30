import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {model} from './model';

let base = './';

// The marketing site is its own build, so the app's build and deploy stay as they are.
// It uses the app's real mannequin; relative paths let it be hosted in any folder.
// `npm run website:live` builds it for /website/ beside the app, which is what Vercel serves.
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
      configResolved: (c) => void (base = c.base),
      transform: (code, id) => (/src\/(data|components)\//.test(id) ? code.replace(/(['"`])\/assets\//g, `$1${base}assets/`) : null),
    },
  ],
  build: {outDir: path.resolve(__dirname, '../build/website'), emptyOutDir: true},
});
