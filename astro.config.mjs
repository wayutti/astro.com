import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import remarkBreaks from 'remark-breaks';

export default defineConfig({
  site: 'https://wayutti.github.io',
  base: '/wayutyan.posts',
  integrations: [
    mdx({
      remarkPlugins: [remarkBreaks],
    }),
  ],
});
