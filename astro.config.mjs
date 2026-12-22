import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adı alınınca burayı güncelle (ör. https://onriletisim.com)
export default defineConfig({
  site: 'https://onriletisim.com',
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
  // Sayfalar '/telefonlar' biçiminde (sonda '/' yok): dist/telefonlar.html olarak üretilir, Cloudflare yönlendirmesiz sunar.
  trailingSlash: 'never',
  // CSS sayfanın içine gömülür: ilk görünmeyi geciktiren ayrı stil dosyası isteği olmaz
  build: { format: 'file', inlineStylesheets: 'always' },
});
