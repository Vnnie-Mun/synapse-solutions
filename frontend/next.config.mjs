/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true
  },
  i18n: {
    locales: ['en', 'sw', 'fr', 'es'],
    defaultLocale: 'en'
  }
};

export default nextConfig;