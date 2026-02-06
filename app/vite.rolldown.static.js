import { defineConfig } from 'rolldown-vite';
import { terserOptions } from './terser.config.js';

export default defineConfig({
  builder: {
    type: 'rolldown'
  },
  build: {
    outDir: 'dist/rolldown/static',
    minify: 'terser',
    terserOptions,
    rollupOptions: {
      input: './src/static.js',
      treeshake: {
        moduleSideEffects: false,
        annotations: true
      },
      output: {
        format: 'es',
        entryFileNames: 'bundle.js',
        chunkFileNames: '[name].js',
      }
    }
  }
});
