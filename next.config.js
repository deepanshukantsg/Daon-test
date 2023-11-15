/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: true,
  },
  images: {
    domains: ['cdn2.thecatapi.com', 'avatars.githubusercontent.com'],
  },
  async headers() { // security headers (this are response headers for all pages)
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cache-control',
            value: 'no-store',
          },
          /*           {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; style-src 'self'; script-src 'self';
            font-src 'self'; form-action 'self'; frame-ancestors 'self';
            img-src 'self' *.s3.eu-west-2.amazonaws.com *.imagin.studio *.cloudfront.net
            https: data:; object-src 'none'; upgrade-insecure-requests",
          }, */
          {
            key: 'Permissions-Policy',
            value: 'accelerometer=(), ambient-light-sensor=(), autoplay=(), battery=(), camera=(), cross-origin-isolated=(), display-capture=(), document-domain=(), encrypted-media=(), execution-while-not-rendered=(), execution-while-out-of-viewport=(), fullscreen=(), geolocation=(), gyroscope=(), keyboard-map=(), magnetometer=(), microphone=(), midi=(), navigation-override=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), sync-xhr=(), usb=(), web-share=(), xr-spatial-tracking=()',
          },
          {
            key: 'Referrer-Policy',
            value: 'no-referrer',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=15552000; includeSubDomains',
          },
          /*           {
            key: 'X-Content-Security-Policy',
            value: "default-src 'self'; style- src 'self'; script- src 'self';
            font - src 'self'; form - action 'self'; frame - ancestors 'self';
            img - src 'self' *.s3.eu - west - 2.amazonaws.com *.imagin.studio
            *.cloudfront.net https: data: ; object - src 'none'; upgrade - insecure - requests",
          }, */
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
