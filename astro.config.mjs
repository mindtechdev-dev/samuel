import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://samiruiz.com',
  integrations: [sitemap()],
  // Mantiene las URLs antiguas de WordPress para no perder SEO
  redirects: {
    '/el-poder-de-tener-una-tienda-online': '/blog/el-poder-de-tener-una-tienda-online',
    '/pasarelas-de-pago-para-tu-tienda-online': '/blog/pasarelas-de-pago-para-tu-tienda-online',
    '/primeros-pasos-en-dropshipping': '/blog/primeros-pasos-en-dropshipping',
  },
});
