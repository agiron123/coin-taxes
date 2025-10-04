import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  sourcemap: true,
  clean: true,
  dts: true,
  outDir: 'dist',
  target: 'node18',
  env: {
    NODE_ENV: process.env.NODE_ENV ?? 'production'
  }
});
