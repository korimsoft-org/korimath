import {defineConfig} from 'tsup';

// One ES module and one declaration file: the sources import without file endings,
// which Node and browsers cannot resolve, so nothing relative may be left in dist/.
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  target: 'es2021',
  dts: true,
  sourcemap: true,
  clean: true,
});
