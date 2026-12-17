import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 正式自訂網域 enochwongtcm.com 預設使用根路徑 '/'
// 如需臨時部署子路徑，可透過環境變量 VITE_BASE_PATH 覆寫
const basePath = process.env.VITE_BASE_PATH || '/';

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
