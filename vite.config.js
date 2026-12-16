// packages
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { crx } from '@crxjs/vite-plugin';
// config
import { createManifest } from './src/manifest/create-manifest.js';

const target = process.env.EXTENSION_TARGET || 'chromium';

export default defineConfig({
  plugins: [
    react(),
    crx({
      manifest: createManifest(target),
      browser: target === 'firefox' ? 'firefox' : 'chrome'
    })
  ],
  resolve: {
    alias: {
      '@app': '/src/app',
      '@extension': '/src/extension'
    }
  },
  build: {
    sourcemap: true,
    emptyOutDir: true
  }
});