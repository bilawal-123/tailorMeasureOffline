import withPWA from 'next-pwa';

const isProd = process.env.NODE_ENV === 'production';

export default withPWA({
  dest: 'public',
  disable: !isProd,         // enable SW only in prod build
  register: true,
  skipWaiting: true,
  // optional: inject manifest path if you keep it in /public
  // buildExcludes: [/middleware-manifest\.json$/],
})({
  reactStrictMode: true,
  // experimental: { appDir: true },
});
