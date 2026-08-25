import { defineConfig } from 'astro/config';
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

const isBuild = process.argv.some((arg) => arg.includes('build'));

export default defineConfig({
  site: 'https://velozestore.com.br',
  output: 'static',
  integrations: [react(), markdoc(), ...(isBuild ? [] : [keystatic()])],
});
