import { MetadataRoute } from 'next';

// GEO/AEO: 明示放行 AI 搜尋/引用爬蟲與訓練爬蟲（曝光導向），後台與 API 路徑仍擋。
// 注意：具名 userAgent 群組會取代 * 群組，故具名群組內重寫 disallow。
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/dashboard/', '/auth'] },
      { userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Bingbot', 'Googlebot', 'GPTBot', 'Google-Extended', 'CCBot', 'Applebot-Extended'], allow: '/', disallow: ['/admin', '/api/', '/dashboard/', '/auth'] },
    ],
    sitemap: 'https://dupe-one.vercel.app/sitemap.xml',
  };
}
