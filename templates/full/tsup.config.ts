import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  sourcemap: true,
  clean: true,
  external: [
    'react', 'react-dom', 'next', 'next/link', 'next/navigation',
    '@zevcommerce/storefront-api', '@zevcommerce/theme-sdk',
    'lucide-react',
  ],
  jsx: 'automatic',
});
