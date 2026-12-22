import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adı alınınca burayı güncelle (ör. https://onriletisim.com)
export default defineConfig({
  site: 'https://onriletisim.com',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
  // CSS sayfanın içine gömülür: ilk görünmeyi geciktiren ayrı stil dosyası isteği olmaz
  build: { inlineStylesheets: 'always' },
});
