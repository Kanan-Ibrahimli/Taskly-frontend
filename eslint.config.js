import globals from 'globals';
import tseslint from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';
import pluginJSX from 'eslint-plugin-jsx-a11y';
import pluginPrettier from 'eslint-plugin-prettier';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,ts,jsx,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      react: pluginReact,
      'jsx-a11y': pluginJSX,
      prettier: pluginPrettier,
    },
    rules: {
      // Airbnb-style rules manually configured
      ...tseslint.configs.recommended.rules,
      ...pluginReact.configs.recommended.rules,
      ...pluginJSX.configs.recommended.rules,

      // Prettier
      'prettier/prettier': 'error',
      'no-console': 'error',

      // Airbnb-style rules manually mimicked
      'react/jsx-filename-extension': [
        'warn',
        { extensions: ['.tsx', '.jsx'] },
      ],
      'import/extensions': 'off',
      'import/no-unresolved': 'off',
      'react/react-in-jsx-scope': 'off',
      'no-promise-executor-return': 'off',
    },
  },
]);
