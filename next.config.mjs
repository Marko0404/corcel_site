import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // standalone потрібен для Docker; на Cloudflare збирає OpenNext
  output: process.env.CF_PAGES || process.env.WORKERS_CI ? undefined : 'standalone',
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
};

export default withNextIntl(nextConfig);
