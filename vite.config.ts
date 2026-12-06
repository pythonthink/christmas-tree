import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/christmas-tree/', // GitHub Pages 项目站点路径
  plugins: [react()],
})
