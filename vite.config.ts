import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// GitHub Pages 子路徑預設為 /enoch-tcm-web/
// 將來切換至自訂域名 enochwongtcm.com 時，改為 '/'（或設環境變量 VITE_BASE_PATH=/）
const basePath = process.env.VITE_BASE_PATH || '/enoch-tcm-web/';

export default defineConfig(({ isSsrBuild }) => ({
  base: basePath,
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks: {
              'react-vendor': ['react', 'react-dom', 'react-router-dom'],
              icons: ['lucide-react'],
            },
          },
        },
  },
}));
