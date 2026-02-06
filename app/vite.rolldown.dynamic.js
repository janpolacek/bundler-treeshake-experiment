import { defineConfig } from 'rolldown-vite';
import { terserOptions } from './terser.config.js';

export default defineConfig({
  builder: {
    type: 'rolldown'
  },
  build: {
    outDir: 'dist/rolldown/dynamic',
    minify: 'terser',
    terserOptions,
    rollupOptions: {
      input: './src/dynamic.js',
      treeshake: {
        moduleSideEffects: false,
        annotations: true
      },
      output: {
        format: 'es',
        entryFileNames: 'bundle.js',
        chunkFileNames: '[name].js',
        inlineDynamicImports: true
      }
    }
  }
});
