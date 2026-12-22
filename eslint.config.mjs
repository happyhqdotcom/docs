import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

export default defineConfig([
  ...nextVitals,
  // Surface new React Compiler diagnostics in existing UI components as warnings.
  // This upgrade preserves their behavior; the React Compiler is not enabled.
  {
    files: ['src/components/{Search,TableOfContents,ThemeSelector}.tsx'],
    rules: {
      'react-hooks/immutability': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
  globalIgnores(['.next/**', '.open-next/**', '.wrangler/**', 'src/content.generated/**', 'public/og/**', 'next-env.d.ts']),
])
