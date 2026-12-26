import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['**/.next/**', '**/dist/**', '**/next-env.d.ts', '.nx/**']),
  {
    files: ['apps/web/**/*.{js,ts,tsx}'],
    extends: [nextVitals, nextTypescript],
    settings: { next: { rootDir: 'apps/web' } },
  },
  {
    // Next.js config files are loaded as CommonJS.
    files: ['apps/web/next.config.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    files: ['apps/price-feed/**/*.ts'],
    extends: [tseslint.configs.recommended],
  },
  // Keep last: turns off rules that Prettier already handles.
  prettier,
]);
