import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Prevent Next.js from picking the parent folder lockfile as workspace root.
  turbopack: {
    root: __dirname,
  },
  images: {
    // Skip Next.js image optimization proxy — Supabase storage URLs resolve
    // through NAT64 which Next.js blocks as "private IP". With unoptimized,
    // the <Image> src is used directly without proxying.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.paypalobjects.com",
      },
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.paypal.com https://www.paypalobjects.com; frame-src 'self' https://www.paypal.com; connect-src 'self' https://www.paypal.com; sandbox;",
  },
  serverExternalPackages: ['bcryptjs'],
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
      allowedOrigins: ['moroccanorganica.com', 'www.moroccanorganica.com', 'localhost:3000'],
    },
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Old site: /organica/argan-oil → new argan oil page
      {
        source: '/organica/argan-oil',
        destination: '/organica/argan-oil-of-morocco',
        permanent: true,
      },
      // Old site: /organica/contact → new /contact page
      {
        source: '/organica/contact',
        destination: '/contact',
        permanent: true,
      },
      // Localized variants for /organica/contact
      {
        source: '/:lang(fr|ar)/organica/contact',
        destination: '/:lang/contact',
        permanent: true,
      },
      // Old PHP: /product_details → new /shop
      {
        source: '/product_details',
        destination: '/shop',
        permanent: true,
      },
      // Legacy PHP root & concatenated path 301 redirects
      {
        source: '/index.php',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index.php/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/contact.php',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/contact.php/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/about-support.php',
        destination: '/organica/about-organica-group-sarl',
        permanent: true,
      },
      {
        source: '/about-support.php/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/product_details.php',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/product_details.php/:path*',
        destination: '/:path*',
        permanent: true,
      },
      // Localized variants for argan-oil redirect
      {
        source: '/:lang(fr|ar)/organica/argan-oil',
        destination: '/:lang/organica/argan-oil-of-morocco',
        permanent: true,
      },
      // Blog post redirects
      {
        source: '/blog/:slug',
        destination: '/blog-details/:slug',
        permanent: true,
      },
      {
        source: '/:lang(fr|ar)/blog/:slug',
        destination: '/:lang/blog-details/:slug',
        permanent: true,
      },
      // Benefits redirects (handled at edge CDN)
      {
        source: '/benefits/:slug',
        destination: '/organica/:slug',
        permanent: true,
      },
      {
        source: '/:lang(fr|ar|en)/benefits/:slug',
        destination: '/:lang/organica/:slug',
        permanent: true,
      },
      // Legacy duplicate / dirty StaticPage & Product slug 301 redirects
      {
        source: '/organica/shop',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/:lang(fr|ar)/organica/shop',
        destination: '/:lang/shop',
        permanent: true,
      },
      {
        source: '/fr/organica/boutique',
        destination: '/fr/shop',
        permanent: true,
      },
      {
        source: '/organica/about',
        destination: '/organica/about-organica-group-sarl',
        permanent: true,
      },
      {
        source: '/:lang(fr|ar)/organica/about',
        destination: '/:lang/organica/about-organica-group-sarl',
        permanent: true,
      },
      {
        source: '/fr/organica/a-propos',
        destination: '/fr/organica/about-organica-group-sarl',
        permanent: true,
      },
      {
        source: '/organica/products',
        destination: '/wholesale-of-moroccan-skincare',
        permanent: true,
      },
      {
        source: '/:lang(fr|ar)/organica/products',
        destination: '/:lang/wholesale-of-moroccan-skincare',
        permanent: true,
      },
      {
        source: '/fr/organica/produits',
        destination: '/fr/wholesale-of-moroccan-skincare',
        permanent: true,
      },
      {
        source: '/organica/blog',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/:lang(fr|ar)/organica/blog',
        destination: '/:lang/blog',
        permanent: true,
      },
      {
        source: '/organica/moroccan-sidr-powder-wholesale-',
        destination: '/organica/moroccan-sidr-powder-wholesale',
        permanent: true,
      },
      {
        source: '/fr/organica/moroccan-sidr-powder-wholesale--fr',
        destination: '/fr/organica/moroccan-sidr-powder-wholesale-fr',
        permanent: true,
      },
      {
        source: '/ar/organica/moroccan-sidr-powder-wholesale--ar',
        destination: '/ar/organica/moroccan-sidr-powder-wholesale-ar',
        permanent: true,
      },
      // Legacy broken footer blog link 301 redirect
      {
        source: '/blog-details/trusted-moroccan-beauty-ingredient-supplier-2026-guide',
        destination: '/blog-details/trusted-moroccan-beauty-ingredient-supplier-for-global-brands-2026-guide',
        permanent: true,
      },
      {
        source: '/:lang(fr|ar)/blog-details/trusted-moroccan-beauty-ingredient-supplier-2026-guide',
        destination: '/:lang/blog-details/trusted-moroccan-beauty-ingredient-supplier-for-global-brands-2026-guide',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Rewrite locale-prefixed NextAuth API routes at the Edge CDN
        {
          source: '/:lang(en|ar|fr)/api/auth',
          destination: '/api/auth',
        },
        {
          source: '/:lang(en|ar|fr)/api/auth/:path*',
          destination: '/api/auth/:path*',
        },
        // Rewrite paginated Shop URLs (?page=2..20) to static SSG route at the Edge CDN (0ms Fluid CPU).
        {
          source: '/shop',
          has: [{ type: 'query', key: 'page', value: '(?<page>[2-9]|1[0-9]|20)' }],
          destination: '/en/shop/page/:page',
        },
        {
          source: '/:lang(en|ar|fr)/shop',
          has: [{ type: 'query', key: 'page', value: '(?<page>[2-9]|1[0-9]|20)' }],
          destination: '/:lang/shop/page/:page',
        },
        // Rewrite default English root path at the Edge CDN (0ms Fluid CPU).
        // Runs in beforeFiles so Vercel resolves App Router RSC payloads
        // (/en.rsc & segment prefetches) before filesystem checks.
        {
          source: '/',
          destination: '/en',
        },
        // Rewrite locale-less public paths to /en/... at the Edge CDN (0ms Fluid CPU).
        // Excludes locales, internal Next/Vercel routes, auth/admin/api, and static assets.
        {
          source: '/:path((?!en(?:/|$)|ar(?:/|$)|fr(?:/|$)|api(?:/|$)|admin(?:/|$)|login(?:/|$)|_next(?:/|$)|_vercel(?:/|$)|_not-found(?:/|$)|_global-error(?:/|$)|images(?:/|$)|.*\\.).*)',
          destination: '/en/:path',
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
