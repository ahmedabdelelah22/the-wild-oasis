// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslint from 'vite-plugin-eslint'; // Import the plugin

export default defineConfig({
  plugins: [
    react(),
    eslint(), // Add the ESLint plugin
  ],
});