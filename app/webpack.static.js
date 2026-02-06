import path from 'path';
import { fileURLToPath } from 'url';
import { terserOptions } from './terser.config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  mode: 'production',
  entry: './src/static.js',
  output: {
    path: path.resolve(__dirname, 'dist/webpack/static'),
    filename: 'bundle.js',
    chunkFilename: '[name].js',
    clean: true
  },
  optimization: {
    usedExports: true,
    sideEffects: true,
    innerGraph: true,
    minimize: true,
    minimizer: [
      new (await import('terser-webpack-plugin')).default({ terserOptions })
    ]
  },
  experiments: {
    outputModule: true,
    topLevelAwait: true
  }
};
