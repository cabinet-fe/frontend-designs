import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 展示站部署在 GitHub Pages 的子路径下，产物里的资源地址都要带上这一段
export default defineConfig({
  base: '/frontend-designs/',
  plugins: [react()],
})
