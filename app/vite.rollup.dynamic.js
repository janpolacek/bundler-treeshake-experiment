import { defineConfig } from 'vite';
import { terserOptions } from './terser.config.js';

export default defineConfig({
  builder: {
    type: 'rollup'
  },
  build: {
    outDir: 'dist/rollup/dynamic',
    minify: 'terser',
    terserOptions,
    rollupOptions: {
      input: './src/dynamic.js',
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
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
