/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/is-:brand-open-on-:holiday',
        destination: '/brand-holiday/:brand/:holiday',
      },
    ];
  },
};

export default nextConfig;
