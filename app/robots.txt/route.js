import { icerik } from '@/lib/depo';
import { tamUrl, NOINDEX } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const BOTLAR = ['*', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot'];

export function GET() {
  const metin = NOINDEX
    ? 'User-agent: *\nDisallow: /\n'
    : `# ${icerik().site.ad}: arama motorları ve yapay zekâ arama botları siteyi okuyabilir.\n${BOTLAR.map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /panel/\nDisallow: /api/\n`).join('\n')}\nSitemap: ${tamUrl('/sitemap.xml')}\n`;
  return new Response(metin, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
