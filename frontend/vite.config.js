import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// `test` is a Vitest-only block — plain `vite build`/`vite dev` ignore it
// entirely, so this adds zero production footprint. Module 04's
// regression-testing strategy; see src/test/.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    globals: false,
  },
})
