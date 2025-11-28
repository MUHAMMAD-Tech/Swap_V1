import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  define: {
    'process.env': {},
  },

  server: {
    host: '0.0.0.0',
    port: 5000,

    // 🔴 ENG MUHIM JOY (ENOSPC FIX)
    watch: {
      usePolling: true,
      interval: 1000,
      ignored: [
        '**/node_modules/**',
        '**/.pnpm-store/**',
        '**/.local/**'
      ],
    },

    hmr: {
      clientPort: 443,
      protocol: 'wss'
    }
  }
})
