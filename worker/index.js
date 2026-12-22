// ONR İletişim Worker: statik siteyi sunar, çerezsiz tıklama/sayfa sayacı tutar.
// Kişisel veri saklamaz: yalnızca gün, olay türü ve kaynak etiketi sayılır (IP, çerez yok).

const EVENTS = { pv: 'Sayfa görüntüleme', wa: 'WhatsApp', tel: 'Arama', map: 'Yol tarifi', sell: 'Telefonunu sat formu', skip: 'Girişi atla' };
const dayTR = (d = new Date()) => new Date(d.getTime() + 3 * 3600e3).toISOString().slice(0, 10);
const clean = (s) => String(s || '').slice(0, 60).replace(/[^\p{L}\p{N}/_.:\- ]/gu, '');

async function sha256(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

async function track(request, env) {
  const ua = request.headers.get('user-agent') || '';
  if (/bot|crawl|spider|preview|headless/i.test(ua)) return new Response(null, { status: 204 });
  let body = '';
  try { body = await request.text(); } catch {}
  const q = new URLSearchParams(body);
  const e = q.get('e');
  if (!EVENTS[e]) return new Response(null, { status: 204 });
  const key = `c:${dayTR()}:${e}:${clean(q.get('s')) || '-'}`;
  const n = parseInt((await env.STATS.get(key)) || '0', 10) + 1;
  await env.STATS.put(key, String(n), { expirationTtl: 60 * 60 * 24 * 400 });
  return new Response(null, { status: 204 });
}

async function stats(request, env) {
  const url = new URL(request.url);
  const k = url.searchParams.get('k') || '';
  if (!env.STATS_KEY_SHA256 || (await sha256(k)) !== env.STATS_KEY_SHA256) {
    return new Response('Bu sayfa için anahtar gerekli.', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  const days = Math.min(90, Math.max(1, parseInt(url.searchParams.get('g') || '30', 10)));
  const since = dayTR(new Date(Date.now() - (days - 1) * 864e5));
  const rows = [];
  let cursor;
  do {
    const r = await env.STATS.list({ prefix: 'c:', cursor });
    for (const x of r.keys) {
      const [, d, e, ...s] = x.name.split(':');
      if (d >= since) rows.push({ d, e, s: s.join(':'), key: x.name });
    }
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  const vals = await Promise.all(rows.map((r) => env.STATS.get(r.key)));
  rows.forEach((r, i) => (r.n = parseInt(vals[i] || '0', 10)));

  const sum = (f) => rows.filter(f).reduce((a, r) => a + r.n, 0);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const by = (e) => {
    const m = {};
    rows.filter((r) => r.e === e).forEach((r) => (m[r.s] = (m[r.s] || 0) + r.n));
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  };
  const table = (title, list, label) => list.length ? `<h2>${title}</h2><table>${list.slice(0, 20).map(([s, n]) => `<tr><td>${esc(label ? label(s) : s)}</td><td>${n}</td></tr>`).join('')}</table>` : '';
  const fault = by('wa').filter(([s]) => s.startsWith('sihirbaz:')).map(([s, n]) => [s.slice(9), n]);
  const ACC = { kilif: 'Kılıf', cam: 'Kırılmaz cam', sarj: 'Şarj', kulaklik: 'Kulaklık', saat: 'Akıllı saat' };
  const accs = by('wa').filter(([s]) => /^(kilif|cam|sarj|kulaklik|saat):/.test(s)).map(([s, n]) => {
    const [c, ...r] = s.split(':'); const t = r.join(':');
    return [`${ACC[c]} · ${t === 'diger' ? 'listede olmayan model' : t}`, n];
  });
  const daily = {};
  rows.filter((r) => r.e !== 'pv').forEach((r) => (daily[r.d] = (daily[r.d] || 0) + r.n));
  const maxD = Math.max(1, ...Object.values(daily));
  const dayList = Object.keys(daily).sort().reverse();

  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>ONR İletişim · istatistik</title>
<style>body{margin:0;background:#1E1B21;color:#F3EFE6;font:16px/1.5 system-ui,sans-serif}main{max-width:900px;margin:0 auto;padding:28px 18px}h1{font-size:28px;margin:0 0 4px}p.s{color:#A39DA8;margin:0 0 24px}
.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.k div{background:#28252C;border:1px solid #3A3640;border-radius:14px;padding:16px}.k b{display:block;font-size:30px;color:#F0DC9E}.k span{color:#C4BEC6;font-size:14px}
h2{font-size:18px;margin:30px 0 10px}table{width:100%;border-collapse:collapse}td{padding:8px 4px;border-bottom:1px solid #3A3640}td:last-child{text-align:right;font-weight:700}
.bar{height:10px;background:#D4AF37;border-radius:5px}nav a{color:#F0DC9E;margin-right:14px}</style></head><body><main>
<h1>ONR İletişim · istatistik</h1><p class="s">Son ${days} gün (${since} – ${dayTR()}). Çerezsiz sayım; kişisel veri tutulmaz.</p>
<nav>${[7, 30, 90].map((g) => `<a href="?k=${encodeURIComponent(k)}&g=${g}">${g} gün</a>`).join('')}</nav>
<div class="k" style="margin-top:16px">${['wa', 'tel', 'map', 'sell', 'pv'].map((e) => `<div><b>${sum((r) => r.e === e)}</b><span>${EVENTS[e]}</span></div>`).join('')}</div>
${table('En çok sorulan arızalar (sihirbaz)', fault)}
${table('En çok sorulan aksesuarlar', accs)}
${table('WhatsApp tıklamaları: nereden?', by('wa'))}
${table('En çok görüntülenen sayfalar', by('pv'))}
${dayList.length ? `<h2>Günlük tıklama (WhatsApp + arama + yol tarifi + form)</h2><table>${dayList.map((d) => `<tr><td style="width:110px">${d}</td><td style="text-align:left"><div class="bar" style="width:${Math.round((daily[d] / maxD) * 100)}%"></div></td><td style="width:50px">${daily[d]}</td></tr>`).join('')}</table>` : '<p class="s">Henüz kayıt yok.</p>'}
</main></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

// Worker'ın kendi ürettiği yanıtlar için güvenlik başlıkları (statik sayfalarınki public/_headers'ta)
const SECURE = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'x-frame-options': 'DENY',
  'strict-transport-security': 'max-age=31536000',
  'x-robots-tag': 'noindex, nofollow',
};
const secure = (r) => { const h = new Headers(r.headers); for (const [k, v] of Object.entries(SECURE)) h.set(k, v); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };

export default {
  async fetch(request, env) {
    const { pathname, hostname } = new URL(request.url);
    if (pathname === '/api/t' && request.method === 'POST') return secure(await track(request, env));
    if (pathname === '/istatistik') return secure(await stats(request, env));
    // Deneme adresi (*.workers.dev) Google'a kapalı; asıl alan adında public/robots.txt geçerli
    if (pathname === '/robots.txt' && hostname.endsWith('.workers.dev')) {
      return new Response('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
    }
    return env.ASSETS.fetch(request);
  },
};
