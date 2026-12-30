import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';

// Builds the local demo page (demo/index.html). Not shipped; not minified.
export default {
  input: 'demo/main.js',
  output: { file: 'demo/dist/demo.js', format: 'es', sourcemap: true },
  plugins: [resolve(), commonjs()],
};
