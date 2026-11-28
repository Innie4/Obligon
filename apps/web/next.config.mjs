/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://obligon.onrender.com/api/:path*',
      },
    ];
  },
};

export default nextConfig;
