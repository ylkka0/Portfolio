import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: { input: { main: 'index.html', masadesk: 'masadesk.html', valonsaralla: 'valonsaralla.html', visualDesign: 'visual-design.html', soite: 'soite.html', taidekupla: 'taidekupla.html', fishingBot: 'fishing-bot.html', pilkki: 'pilkki-1999.html', djatlov: 'djatlov.html', mpappa: 'mpappa.html', mcpSeoAgent: 'mcp-seo-agent.html' } },
  },
});
