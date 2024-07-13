import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';
import path from 'path';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: {
    alias: {
      '@/': 'src/',
    },
  },
  server: {
    port: parseInt(process.env.FRONTEND_PORT || '3000'),
  },
  define: {
    'process.env.BACKEND_PORT': process.env.BACKEND_PORT,
  },
});
