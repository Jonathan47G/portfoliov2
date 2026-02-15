import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  root: __dirname,
  esbuild: {
    jsx: 'automatic',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.spec.{ts,tsx,js,jsx}', 'specs/**/*.spec.{ts,tsx,js,jsx}'],
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@portfoliov2/portfolio-feature': resolve(__dirname, '../../libs/portfolio/feature/src/index.ts'),
      '@shared/feature': resolve(__dirname, '../../libs/shared/feature/src/index.ts'),
      '@shared/shadcn': resolve(__dirname, '../../libs/shared/shadcn/src/index.ts'),
      '@shared/type': resolve(__dirname, '../../libs/shared/type/src/index.ts'),
      '@shared/utils': resolve(__dirname, '../../libs/shared/utils/src/index.ts'),
    },
  },
});

