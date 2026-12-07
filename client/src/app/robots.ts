import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { isProductionDeployment } from '@/lib/seo';

const PRIVATE_PATHS = [
  '/admin',
  '/employee/',
  '/seller/dashboard',
  '/user/',
  '/login',
  '/register',
  '/export/',
  '/*/proposal',
  '/proposals/',
  '/list-property/bulk-upload',
  '/api/',
  '/private/',
];

// Search and AI crawlers that are explicitly welcome. A bot-specific group
// replaces the "*" group, so each one repeats the private-path disallows.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Amazonbot',
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'CCBot',
  'cohere-ai',
  'DuckAssistBot',
  'MistralAI-User',
  'YouBot',
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url.replace(/\/$/, '');

  // Preview deployments (*.vercel.app) stay crawlable so bots can see their
  // noindex meta tag; see buildDefaultMetadata().
  if (!isProductionDeployment()) {
    return { rules: { userAgent: '*', allow: '/' } };
  }

  return {
    rules: [
      {
        userAgent: '*',
        // /_next/ holds the JS/CSS/images Google needs to render pages.
        allow: ['/', '/_next/'],
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: AI_CRAWLERS,
        allow: ['/', '/_next/'],
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
