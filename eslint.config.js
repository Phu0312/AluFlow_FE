import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'

export default defineConfig([
  globalIgnores(['dist', '.agents', '.claude']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    // File shadcn sinh ra export cả variants lẫn component, không áp dụng rule Fast Refresh
    files: ['src/shared/components/ui/**'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    // File cấu hình chạy bằng Node, không phải trình duyệt
    files: ['*.config.js'],
    languageOptions: { globals: globals.node },
  },
])
