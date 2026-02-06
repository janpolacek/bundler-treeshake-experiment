import { defineConfig } from 'vite';
import { terserOptions } from './terser.config.js';

export default defineConfig({
  builder: {
    type: 'rollup'
  },
  build: {
    outDir: 'dist/rollup/static',
    minify: 'terser',
    terserOptions,
    rollupOptions: {
      input: './src/static.js',
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        annotations: true
      },
      output: {
        format: 'es',
        entryFileNames: 'bundle.js',
        inlineDynamicImports: true
      }
    }
  }
});
