/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: true,
  },
  images: {
    // To render images on next app, you must add the allowed image domains here
    domains: ['cdn2.thecatapi.com', 'avatars.githubusercontent.com'],
  },
};

module.exports = nextConfig;
