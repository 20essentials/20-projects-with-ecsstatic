// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'static'
  },

  //Deploy normal project
  // base: '/project-1122/',
  // site: 'https://20essentials.github.io/project-1122/'

  //Deploy 20 Projects
  base: '/20-projects-with-ecsstatic/',
  site: 'https://20essentials.github.io/20-projects-with-ecsstatic/',

  //Localhost
  // site: 'http://localhost:4321/',

  integrations: [react()]
});