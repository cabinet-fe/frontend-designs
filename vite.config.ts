import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 展示站部署在 GitHub Pages 的子路径下，产物里的资源地址都要带上这一段
export default defineConfig({
  base: '/frontend-designs/',
  plugins: [react()],
  // 修改风格文档时，浏览器仍可复用 React 与 YAML 运行时的缓存。
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'runtime', test: /node_modules\/(react|react-dom|scheduler|yaml)\// }],
        },
      },
    },
  },
})
