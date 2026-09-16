import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'lucide-react/dist/esm/icons/file-x.js': path.resolve(__dirname, 'node_modules/lucide-react/dist/esm/icons/file-x-2.js'),
    }
  }
})
