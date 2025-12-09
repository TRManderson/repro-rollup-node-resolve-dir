import nodeResolve from '@rollup/plugin-node-resolve';

/** @type { import('rollup').RollupOptions } */
const config = {
  external: (source) => !source.endsWith('src/test.js'),
  input: 'src/test.js',
  output: {
    file: 'out/test.js',
    format: 'es'
  },
  plugins: [nodeResolve()]
}
export default config;