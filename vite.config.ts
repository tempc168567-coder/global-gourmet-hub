import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

// GitHub Pages 部署時，VITE_BASE_PATH 會由 CI 自動帶入 repo 名稱
// 本機開發時不設定此變數，預設為 '/'
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base,
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
