import js from '@eslint/js';
import pluginQuery from '@tanstack/eslint-plugin-query';
import { defineConfig, globalIgnores } from 'eslint/config';
import hooksOrder from 'eslint-plugin-hooks';
import importPlugin from 'eslint-plugin-import';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'simple-import-sort': simpleImportSort,
      import: importPlugin,
      hooks: hooksOrder,
    },
    rules: {
      'hooks/sort': [
        'warn',
        {
          groups: [
            'useContext',
            'useState',
            'useRef',
            'useMemo',
            'useCallback',
            'useEffect',
            'useLayoutEffect',
          ],
        },
      ],
      // Sort and group imports
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // 1. Side effect & react first
            ['^\\u0000', '^react$'],
            // 2. Packages (e.g. lodash, react-router, etc.)
            ['^@?\\w'],
            // 3. Your absolute aliases
            ['^@/(.*)$', '^~/(.*)$'],
            // 4. Parent imports
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            // 5. Siblings & index
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
            // 6. Styles last (optional)
            ['\\.(css|scss|less|pcss)$'],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',

      // Nice-to-haves with sorting
      'import/no-duplicates': 'error',
      'import/newline-after-import': ['error', { count: 1 }],
    },
  },
  ...pluginQuery.configs['flat/recommended'],
]);
