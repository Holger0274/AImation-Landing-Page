const path = require('path');
const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Emit canonicals in the initial <head>, including video timestamp URLs.
  // GSC missed the canonical for ?t=96; raw HTML had it in the body.
  // Metadata comes from local data, with no remote lookup.
  htmlLimitedBots: /.*/,
  // OG image handlers read these originals at runtime. Keep the file list narrow:
  // the full video library must not be bundled into serverless functions.
  outputFileTracingIncludes: {
    '/*/blog/claude-3d-builds-step-cad/opengraph-image': ['public/images/blog/claude-3d-builds/steckerhalter-3d-druck.webp'],
    '/*/blog/cad-baugruppe-ki-montierbarkeit-pruefen/opengraph-image': ['public/videos/ai2cad/baugruppe.webp'],
    '/*/blog/technische-zeichnung-ki-masse-pruefen/opengraph-image': ['public/videos/ai2cad/zeichnung-lagersitz.webp'],
    '/*/blog/ki-schaltplan-regelwerk-projektpruefung/opengraph-image': ['public/videos/elektrik/schaltplan.webp'],
    '/*/blog/ki-cad-modell-zeichnung-deterministisch-pruefen/opengraph-image': ['public/videos/ai2cad/zeichnung-lagersitz.webp'],
    '/*/blog/zeichnungsableitung-3d-modell-technische-zeichnung/opengraph-image': ['public/videos/ai2cad/zeichnung.webp'],
    '/*/blog/cad-am-handy-workstation/opengraph-image': ['public/videos/ai2cad/skizze.webp'],
    '/*/blog/ki-cnc-drehprogramm-cad-cam/opengraph-image': ['public/videos/ai2cad/cnc.webp'],
    '/*/blog/ki-schaltplan-erstellen-pruefen/opengraph-image': ['public/videos/elektrik/kurzschluss.webp'],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // ESM package support for @lobehub/icons
  transpilePackages: ['@lobehub/icons'],
  async redirects() {
    return [
      ...['', '/en'].map(prefix => ({
        source: prefix + '/schulungen/excel-mit-copilot',
        destination: prefix + '/schulungen/copilot-fortgeschrittene#excel',
        permanent: true,
      })),
      { source: '/en/impressum', destination: '/impressum', permanent: true },
      { source: '/en/datenschutz', destination: '/datenschutz', permanent: true },
      { source: '/en/blog/:slug', destination: '/blog/:slug', permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  // Turbopack alias: stub out @lobehub/ui which is only used by
  // @lobehub/icons' Dashboard/Editor components we never import.
  // Without this, the build fails pulling in antd + heavy deps.
  turbopack: {
    resolveAlias: {
      '@lobehub/ui': './lib/stubs/lobehub-ui.js',
      '@lobehub/ui/storybook': './lib/stubs/lobehub-ui.js',
      '@lobehub/ui/icons': './lib/stubs/lobehub-ui.js',
      'antd-style': './lib/stubs/lobehub-ui.js',
      'antd': './lib/stubs/lobehub-ui.js',
    },
  },
  // Webpack fallback for non-Turbopack builds (e.g. Vercel)
  webpack: (config, { webpack }) => {
    const stub = path.resolve(__dirname, 'lib/stubs/lobehub-ui.js');
    config.resolve.alias['antd-style'] = stub;
    config.resolve.alias['antd'] = stub;
    // Use NormalModuleReplacementPlugin to catch @lobehub/ui and all subpaths
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(
        /^@lobehub\/ui(\/.*)?$/,
        stub
      )
    );
    return config;
  },
};

module.exports = withNextIntl(nextConfig);
