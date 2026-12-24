import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// React 19's default server build needs MessageChannel, which the Workers runtime
// lacks at our compatibility date, so the whole Worker fails to start. Use the edge
// build instead. Build only: `astro dev` renders in Node.
const reactEdgeServer = {
  name: 'react-edge-server',
  hooks: {
    'astro:config:setup': ({ command, updateConfig }) => {
      if (command !== 'build') return;
      updateConfig({
        vite: { resolve: { alias: { 'react-dom/server': 'react-dom/server.edge' } } },
      });
    },
  },
};

export default defineConfig({
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
  }),
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    reactEdgeServer,
    markdoc(),
    keystatic(),
    sitemap(),
  ],
  site: 'https://straystream.com', // Update with your domain
});
