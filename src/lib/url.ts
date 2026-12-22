// Sayfa yolunu tek biçime getirir: '/telefonlar.html', '/telefonlar/' ve '/telefonlar' → '/telefonlar'; ana sayfa '/'.
// build.format 'file' iken Astro.url.pathname '.html' ile döner; kanonik adres, menü işareti ve şemalar bu yolu kullanır.
export const cleanPath = (p: string) => p.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '') || '/';
